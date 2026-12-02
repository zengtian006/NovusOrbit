"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  BookmarkCheck,
  Check,
  Compass,
  FileText,
  Lock,
  MessageSquare,
  Mic,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";
import { LogoMark } from "@/components/Logo";

/*
 * Signed-out home page. One job: get a visitor to upload a CV (the activation
 * metric in marketing/ACTION-PLAN.md). Guests can already do that without an
 * account, so "Try it free" leads; sign-up and sign-in are always one click away.
 */

/** Where "Try it free" lands: the first guest-enabled step (see GuestBanner). */
const TRY_HREF = "/portfolio";

/** CTA clicks go to GTM: the in-app tracker only records signed-in users. */
function trackCta(cta: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: "landing_cta_click", cta });
}

function startSignUp(cta: string) {
  trackCta(cta);
  signIn("google", { callbackUrl: "/" });
}

const GoogleIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden>
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

const btnPrimary =
  "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-sm shadow-indigo-600/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950";
const btnSecondary =
  "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950";

export function HomeLanding() {
  const { t } = useTranslation();

  return (
    <div className="min-h-full animate-fade-in">
      {/* ------------------------------------------------------------ */}
      {/* Top bar: browse links left, account actions right            */}
      {/* ------------------------------------------------------------ */}
      <header className="sticky top-0 z-20 border-b border-slate-200/70 dark:border-slate-800/70 bg-slate-50/85 dark:bg-slate-950/85 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-2">
          <nav className="flex items-center gap-1 text-sm">
            <Link href="/features" className="px-3 py-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800">
              {t("Features")}
            </Link>
            <Link href="/guides" className="hidden sm:inline-block px-3 py-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800">
              {t("Guides")}
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => startSignUp("nav_sign_in")}
              className="px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800"
            >
              {t("Sign in")}
            </button>
            <button
              onClick={() => startSignUp("nav_sign_up")}
              className="px-3.5 py-1.5 rounded-lg text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            >
              {t("Sign up free")}
            </button>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------------ */}
      {/* Hero                                                         */}
      {/* ------------------------------------------------------------ */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-gradient-to-br from-indigo-200/50 via-cyan-100/40 to-transparent dark:from-indigo-600/20 dark:via-cyan-500/10 blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-20 sm:pb-24 grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr] items-center">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 dark:bg-slate-900/80 ring-1 ring-slate-200 dark:ring-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" aria-hidden />
              {t("Free · Open source · No credit card")}
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight leading-[1.08] text-slate-900 dark:text-white">
              {t("Land your next job with an AI that knows")}{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">{t("your CV")}</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0">
              {t("Upload your CV once. NovusOrbit finds jobs that fit, tailors your resume to each one, and preps you for the interview, all from your real experience.")}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
              <Link href={TRY_HREF} onClick={() => trackCta("hero_try")} className={btnPrimary}>
                {t("Try it free, no sign-up")}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button onClick={() => startSignUp("hero_sign_up")} className={btnSecondary}>
                <GoogleIcon />
                {t("Sign up with Google")}
              </button>
            </div>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              {t("Already have an account?")}{" "}
              <button onClick={() => startSignUp("hero_sign_in")} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                {t("Sign in")}
              </button>
            </p>
          </div>

          <ProductPreview />
        </div>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Try it now: what a guest can do in the next two minutes      */}
      {/* ------------------------------------------------------------ */}
      <section className="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <SectionHeading
            eyebrow={t("Try it now")}
            title={t("See what it can do in two minutes")}
            sub={t("No account needed for the first two steps.")}
          />
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            <TryStep
              n={1}
              icon={Upload}
              title={t("Upload your CV")}
              body={t("PDF or Word. It becomes the source for every answer, match and rewrite.")}
              cta={<Link href={TRY_HREF} onClick={() => trackCta("step_upload")} className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1">{t("Upload now")}<ArrowRight className="w-3.5 h-3.5" /></Link>}
            />
            <TryStep
              n={2}
              icon={MessageSquare}
              title={t("Ask anything about it")}
              body={t("\"What should I highlight for a PM role?\" Get answers grounded in your own experience.")}
              cta={<Link href="/ask" onClick={() => trackCta("step_ask")} className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1">{t("Ask a question")}<ArrowRight className="w-3.5 h-3.5" /></Link>}
            />
            <TryStep
              n={3}
              icon={Lock}
              locked
              title={t("Sign up to unlock the rest")}
              body={t("Job matching, resume tailoring, interview prep and an application tracker. Still free.")}
              cta={<button onClick={() => startSignUp("step_unlock")} className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1">{t("Sign up free")}<ArrowRight className="w-3.5 h-3.5" /></button>}
            />
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Features: one card per outcome, each with its own page       */}
      {/* ------------------------------------------------------------ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <SectionHeading
          eyebrow={t("Everything in one place")}
          title={t("From CV to offer, without the busywork")}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            href="/features/ai-job-matching"
            icon={Compass}
            title={t("Job matches that fit")}
            body={t("Openings from LinkedIn, Indeed, Glassdoor and more, ranked against your CV.")}
          />
          <FeatureCard
            href="/features/tailor-resume-to-job-description"
            icon={FileText}
            title={t("A resume for every job")}
            body={t("Tailor your resume to a job description in seconds, with no invented facts.")}
          />
          <FeatureCard
            href="/features/ai-interview-prep"
            icon={Mic}
            title={t("Interview prep")}
            body={t("Likely questions for the role, with answers drawn from your real experience.")}
          />
          <FeatureCard
            href="/features/job-application-tracker"
            icon={BookmarkCheck}
            title={t("Application tracker")}
            body={t("Keep every saved job and its status in one board, from interested to offered.")}
          />
        </div>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Guest vs account: why signing up is worth it                 */}
      {/* ------------------------------------------------------------ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
        <SectionHeading eyebrow={t("Pricing")} title={t("Free either way. An account unlocks everything.")} />
        <div className="mt-10 grid gap-4 md:grid-cols-2 max-w-4xl mx-auto">
          <PlanCard
            name={t("Guest")}
            tagline={t("Try it right now")}
            items={[t("Upload 1 CV"), t("10 questions a day about your CV and career"), t("No sign-up, start in seconds")]}
            action={
              <Link href={TRY_HREF} onClick={() => trackCta("plan_guest")} className={`${btnSecondary} w-full`}>
                {t("Try it free, no sign-up")}
              </Link>
            }
          />
          <PlanCard
            highlight
            name={t("Free account")}
            tagline={t("Sign in with Google")}
            items={[
              t("Your CV saved to your account"),
              t("Job matches ranked against your CV"),
              t("Resume tailored to each job"),
              t("Interview prep for every saved job"),
              t("Application tracker"),
              t("Pick up where you left off on any device"),
            ]}
            action={
              <button onClick={() => startSignUp("plan_account")} className={`${btnPrimary} w-full`}>
                <GoogleIcon />
                {t("Sign up with Google")}
              </button>
            }
          />
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-slate-600 dark:text-slate-400">
          <li className="inline-flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-500" aria-hidden />{t("Your CV and history stay private to your account")}</li>
          <li className="inline-flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" aria-hidden />{t("No paywall, no credit card")}</li>
          <li className="inline-flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" aria-hidden />{t("Open source")}</li>
        </ul>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Closing CTA                                                  */}
      {/* ------------------------------------------------------------ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-cyan-600 px-6 py-12 sm:px-12 sm:py-14 text-center text-white shadow-lg">
          <div aria-hidden className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/10" />
          <div aria-hidden className="absolute -left-10 -bottom-20 w-56 h-56 rounded-full bg-white/10" />
          <h2 className="relative text-2xl sm:text-3xl font-semibold tracking-tight">{t("Your next role starts with one upload.")}</h2>
          <p className="relative mt-3 text-white/80 max-w-xl mx-auto">{t("Two minutes to see your first answers. No account needed.")}</p>
          <div className="relative mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href={TRY_HREF} onClick={() => trackCta("footer_try")} className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-indigo-700 font-semibold shadow-sm hover:bg-indigo-50 transition-colors">
              {t("Try it free, no sign-up")}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button onClick={() => startSignUp("footer_sign_up")} className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/40 text-white font-semibold hover:bg-white/10 transition-colors">
              {t("Sign up free")}
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <LogoMark size={20} />
            <span className="font-semibold text-slate-700 dark:text-slate-200">NovusOrbit</span>
          </div>
          <nav className="sm:ml-auto flex flex-wrap justify-center gap-x-5 gap-y-2">
            <Link href="/features" className="hover:text-slate-900 dark:hover:text-white">{t("Features")}</Link>
            <Link href="/guides" className="hover:text-slate-900 dark:hover:text-white">{t("Career guides")}</Link>
            <Link href="/privacy" className="hover:text-slate-900 dark:hover:text-white">{t("Privacy")}</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

function SectionHeading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">{eyebrow}</p>
      <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">{title}</h2>
      {sub && <p className="mt-3 text-slate-500 dark:text-slate-400">{sub}</p>}
    </div>
  );
}

function TryStep({
  n,
  icon: Icon,
  title,
  body,
  cta,
  locked,
}: {
  n: number;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
  cta: React.ReactNode;
  locked?: boolean;
}) {
  return (
    <li className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-5 flex flex-col">
      <div className="flex items-center gap-3">
        <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${locked ? "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300" : "bg-indigo-600 text-white"}`}>
          <Icon className="w-[18px] h-[18px]" />
        </span>
        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">0{n}</span>
      </div>
      <h3 className="mt-4 font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-500 dark:text-slate-400 flex-1">{body}</p>
      <div className="mt-4">{cta}</div>
    </li>
  );
}

function FeatureCard({
  href,
  icon: Icon,
  title,
  body,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
}) {
  const { t } = useTranslation();
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-500/40 transition-all"
    >
      <span className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 flex items-center justify-center">
        <Icon className="w-5 h-5" />
      </span>
      <h3 className="mt-4 font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{body}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
        {t("Learn more")}
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

function PlanCard({
  name,
  tagline,
  items,
  action,
  highlight,
}: {
  name: string;
  tagline: string;
  items: string[];
  action: React.ReactNode;
  highlight?: boolean;
}) {
  const { t } = useTranslation();
  return (
    <div
      className={`relative rounded-2xl p-6 flex flex-col bg-white dark:bg-slate-900 ${
        highlight
          ? "border-2 border-indigo-500 shadow-lg shadow-indigo-500/10"
          : "border border-slate-200 dark:border-slate-800 shadow-sm"
      }`}
    >
      {highlight && (
        <span className="absolute -top-3 left-6 px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-xs font-semibold">
          {t("Recommended")}
        </span>
      )}
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{name}</h3>
        <span className="text-2xl font-semibold text-slate-900 dark:text-white">$0</span>
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400">{tagline}</p>
      <ul className="mt-5 space-y-2.5 flex-1">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
            <Check className={`w-4 h-4 mt-0.5 shrink-0 ${highlight ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400"}`} aria-hidden />
            {it}
          </li>
        ))}
      </ul>
      <div className="mt-6">{action}</div>
    </div>
  );
}

/** Stylised preview of the product: a match, a tailored bullet, a likely question. */
function ProductPreview() {
  const { t } = useTranslation();
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-md select-none">
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 dark:from-indigo-500/15 dark:to-cyan-500/10 blur-xl" />

      <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden">
        {/* Window chrome */}
        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-slate-100 dark:border-slate-800">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-200 dark:bg-slate-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-200 dark:bg-slate-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-200 dark:bg-slate-700" />
          <span className="ml-3 text-[11px] text-slate-400">{t("Matched jobs")}</span>
        </div>

        {/* Job matches */}
        <ul className="p-3 space-y-2">
          {[
            { title: t("Senior Product Manager"), company: "Northwind", score: 92, tone: "emerald" },
            { title: t("Product Lead, Growth"), company: "Contoso", score: 87, tone: "emerald" },
            { title: t("Product Manager, Platform"), company: "Fabrikam", score: 74, tone: "amber" },
          ].map((j, i) => (
            <li
              key={j.company}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${i === 0 ? "bg-indigo-50/70 dark:bg-indigo-500/10 ring-1 ring-indigo-100 dark:ring-indigo-500/20" : ""}`}
            >
              <span className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300 text-xs font-bold flex items-center justify-center">
                {j.company[0]}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{j.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{j.company}</p>
              </div>
              <span
                className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                  j.tone === "emerald"
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                    : "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                }`}
              >
                {j.score}% {t("match")}
              </span>
            </li>
          ))}
        </ul>

        {/* Tailored bullet */}
        <div className="mx-3 mb-3 rounded-xl border border-slate-100 dark:border-slate-800 p-3">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <FileText className="w-3 h-3" /> {t("Tailored for Northwind")}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-400 line-through decoration-rose-400/70">
            {t("Managed product roadmap for mobile app.")}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200 bg-emerald-50 dark:bg-emerald-500/10 rounded-md px-1.5 py-1">
            {t("Owned the mobile roadmap end to end, lifting weekly retention 18% through three experiment-led launches.")}
          </p>
        </div>
      </div>

      {/* Floating interview card */}
      <div className="relative mt-3 ml-auto mr-2 sm:-mr-6 w-64 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg p-3">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
          <Mic className="w-3.5 h-3.5" /> {t("Likely interview question")}
        </p>
        <p className="mt-1.5 text-xs leading-snug text-slate-700 dark:text-slate-200">
          {t("\"Tell me about a launch that didn't go to plan.\"")}
        </p>
        <div className="mt-2 space-y-1">
          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800" />
          <div className="h-1.5 w-4/5 rounded-full bg-slate-100 dark:bg-slate-800" />
        </div>
      </div>
    </div>
  );
}
