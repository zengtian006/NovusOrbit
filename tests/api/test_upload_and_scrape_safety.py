"""Regression tests: upload paths stay inside the KB, scrape-jd only fetches job boards."""

import asyncio
import io

from fastapi import HTTPException, UploadFile
import pytest

from src.api.routers import job_suggest, knowledge
from src.mcp.scrapers.base import BaseScraper
from src.mcp.scrapers.indeed import IndeedScraper
from src.mcp.scrapers.linkedin import LinkedInScraper


def test_save_upload_strips_path_components(tmp_path):
    raw = tmp_path / "raw"
    raw.mkdir()
    upload = UploadFile(file=io.BytesIO(b"cv"), filename="../../evil.pdf")

    name = knowledge._save_upload(upload, raw)

    assert name == "evil.pdf"
    assert (raw / "evil.pdf").read_bytes() == b"cv"
    assert not (tmp_path.parent / "evil.pdf").exists()


def test_save_upload_rejects_oversized_file_and_cleans_up(tmp_path, monkeypatch):
    monkeypatch.setattr(knowledge.DocumentValidator, "MAX_FILE_SIZE", 4)
    upload = UploadFile(file=io.BytesIO(b"too big"), filename="cv.pdf")

    with pytest.raises(HTTPException) as e:
        knowledge._save_upload(upload, tmp_path)

    assert e.value.status_code == 400
    assert not (tmp_path / "cv.pdf").exists()


@pytest.mark.parametrize("name", ["../x", "a/b", "a\\b", ".hidden", "  ", "x" * 101])
def test_kb_name_rejects_path_tricks(name):
    with pytest.raises(HTTPException):
        knowledge._validate_kb_name(name)


def test_kb_name_allows_normal_names():
    knowledge._validate_kb_name("My Portfolio")


@pytest.mark.parametrize(
    "url,expected",
    [
        ("https://www.indeed.com/viewjob?jk=1", IndeedScraper),
        ("https://uk.linkedin.com/jobs/view/1", LinkedInScraper),
        ("http://www.indeed.com/viewjob?jk=1", None),
        ("https://evil.com/?indeed.com", None),
        ("https://notindeed.com/x", None),
        ("http://169.254.169.254/latest/meta-data/?linkedin.com", None),
    ],
)
def test_scraper_selected_by_real_hostname(url, expected):
    assert job_suggest._scraper_for_url(url) is expected


def test_scraper_close_releases_client():
    async def run():
        scraper = BaseScraper()
        client = await scraper._get_client()
        await scraper.close()
        return client.is_closed

    assert asyncio.run(run()) is True
