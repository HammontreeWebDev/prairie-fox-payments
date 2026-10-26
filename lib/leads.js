import { siteConfig } from "./site-data";

/**
 * Single hand-off point for contact-form leads. Resolves `{ ok: true }` only
 * when the receiving service accepted the lead, so the form never shows a
 * success message for a message that went nowhere.
 *
 * Delivery is configured with `LEAD_WEBHOOK_URL`: any endpoint that accepts a
 * JSON POST (form backend, email service, CRM, or automation webhook).
 */
export async function deliverLead(lead) {
  const url = process.env.LEAD_WEBHOOK_URL;

  if (!url) {
    console.warn("[leads] LEAD_WEBHOOK_URL is not set; lead was not delivered.");
    return { ok: false, reason: "not-configured" };
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        ...lead,
        source: `${siteConfig.url}/contact`,
        submittedAt: new Date().toISOString(),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error(`[leads] Delivery failed with HTTP ${response.status}.`);
      return { ok: false, reason: "rejected" };
    }

    return { ok: true };
  } catch (error) {
    console.error("[leads] Delivery failed:", error?.name ?? "Error");
    return { ok: false, reason: "network" };
  }
}
