import "server-only";
import { Resend } from "resend";
import { siteConfig } from "./site-data";

/**
 * Single hand-off point for contact-form leads. Resolves `{ ok: true }` only
 * when at least one channel accepted the lead, so the form never shows a
 * success message for a message that went nowhere.
 *
 * Channels (configure either or both; see .env.example):
 * - Email via the Resend SDK: RESEND_API_KEY, LEAD_EMAIL_FROM, LEAD_EMAIL_TO
 * - Webhook (CRM, form backend, automation): LEAD_WEBHOOK_URL
 */
export async function deliverLead(lead) {
  const submittedAt = new Date().toISOString();
  const channels = [];

  if (process.env.RESEND_API_KEY && process.env.LEAD_EMAIL_FROM) {
    channels.push(["email", () => sendEmail(lead, submittedAt)]);
  } else if (process.env.RESEND_API_KEY || process.env.LEAD_EMAIL_FROM) {
    console.warn(
      `[leads] Email is half-configured: ${
        process.env.RESEND_API_KEY ? "LEAD_EMAIL_FROM" : "RESEND_API_KEY"
      } is empty.`,
    );
  }
  if (process.env.LEAD_WEBHOOK_URL) {
    channels.push(["webhook", () => postWebhook(lead, submittedAt)]);
  }

  if (channels.length === 0) {
    console.warn(
      "[leads] No delivery channel is configured (set RESEND_API_KEY and LEAD_EMAIL_FROM, or LEAD_WEBHOOK_URL); lead was not delivered.",
    );
    return { ok: false, reason: "not-configured" };
  }

  const results = await Promise.all(
    channels.map(async ([name, send]) => {
      try {
        return await send();
      } catch (error) {
        console.error(`[leads] ${name} delivery failed:`, error?.name ?? "Error");
        return false;
      }
    }),
  );

  return results.some(Boolean) ? { ok: true } : { ok: false, reason: "rejected" };
}

async function sendEmail(lead, submittedAt) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const to = process.env.LEAD_EMAIL_TO || siteConfig.email;
  const subject = singleLine(
    `New website inquiry from ${lead.name}${lead.business ? ` (${lead.business})` : ""}`,
  );

  const rows = [
    ["Name", lead.name],
    ["Business", lead.business],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Submitted", submittedAt],
  ].filter(([, value]) => value);

  const text = [
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    lead.message || "(No message)",
  ].join("\n");

  const html = `
    <table cellpadding="6" style="font-family:Arial,sans-serif;font-size:15px;border-collapse:collapse">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="color:#5b6b66;vertical-align:top">${escapeHtml(label)}</td><td>${escapeHtml(value)}</td></tr>`,
        )
        .join("")}
    </table>
    <p style="font-family:Arial,sans-serif;font-size:15px;white-space:pre-wrap">${escapeHtml(
      lead.message || "(No message)",
    )}</p>
    <p style="font-family:Arial,sans-serif;font-size:12px;color:#5b6b66">Sent from the contact form at ${escapeHtml(
      siteConfig.url,
    )}/contact. Reply to this email to answer ${escapeHtml(lead.name)} directly.</p>`;

  const { data, error } = await resend.emails.send({
    from: process.env.LEAD_EMAIL_FROM,
    to: [to],
    replyTo: lead.email,
    subject,
    text,
    html,
    tags: [{ name: "source", value: "contact_form" }],
  });

  if (error) {
    console.error(`[leads] email delivery failed: ${error.name}: ${error.message}`);
    return false;
  }

  console.info(`[leads] email sent (id ${data.id}).`);
  return true;
}

async function postWebhook(lead, submittedAt) {
  const response = await fetch(process.env.LEAD_WEBHOOK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      ...lead,
      source: `${siteConfig.url}/contact`,
      submittedAt,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    console.error(`[leads] webhook delivery failed with HTTP ${response.status}.`);
  }
  return response.ok;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function singleLine(value) {
  return value.replace(/[\r\n]+/g, " ").slice(0, 200);
}
