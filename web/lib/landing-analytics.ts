/**
 * Landing-page CTA clicks, sent to GA4 as `landing_cta_click` with a `cta` param.
 *
 * The in-app tracker (/api/analytics/track) only records signed-in users, so
 * landing clicks go to GA instead, through the page's gtag(): the GA4 tag in
 * the GTM container (GTM-5P8LDC66) picks up gtag event commands, so there is
 * no second Google script and no double page views. Don't also add a GTM tag
 * for this event, or every click counts twice.
 */

/** GA4 property the GTM container sends to. */
export const GA_MEASUREMENT_ID = "G-C47H9QSMW5";

const EVENT = "landing_cta_click";

/** Clicks waiting to be sent after a round trip to Google sign-in. */
const PENDING_KEY = "novusorbit-pending-cta";

type Gtag = (...args: unknown[]) => void;

function send(cta: string) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("event", EVENT, { cta, send_to: GA_MEASUREMENT_ID });
}

/** For clicks that stay on the site: send now. */
export function trackCta(cta: string) {
  if (typeof window === "undefined") return;
  send(cta);
}

/**
 * For clicks that leave for Google sign-in straight away. GA4 batches hits for
 * a few seconds and drops the batch when the tab navigates away, so sending
 * now loses the click. Keep it in this tab's sessionStorage (which survives
 * the round trip) and send it when the visitor is back: see flushQueuedCta.
 * A visitor who abandons at Google is counted only if they return in that tab.
 */
export function queueCta(cta: string) {
  if (typeof window === "undefined") return;
  try {
    const raw = sessionStorage.getItem(PENDING_KEY);
    const pending: string[] = raw ? JSON.parse(raw) : [];
    pending.push(cta);
    sessionStorage.setItem(PENDING_KEY, JSON.stringify(pending));
  } catch {
    // Storage blocked: the click goes unrecorded rather than delaying sign-in.
  }
}

/** Send any clicks queued before a sign-in redirect. Call once per page load. */
export function flushQueuedCta() {
  if (typeof window === "undefined") return;
  let pending: string[] = [];
  try {
    const raw = sessionStorage.getItem(PENDING_KEY);
    if (!raw) return;
    sessionStorage.removeItem(PENDING_KEY);
    pending = JSON.parse(raw);
  } catch {
    return;
  }
  if (Array.isArray(pending)) pending.forEach((cta) => typeof cta === "string" && send(cta));
}
