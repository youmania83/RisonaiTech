export type LeadDetails = {
  name: string | null;
  email: string | null;
  phone: string | null;
  country: string | null;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function displayValue(value: string | null): string {
  return value ? escapeHtml(value) : "<i>not provided</i>";
}

export function isCompleteLead(lead: LeadDetails): boolean {
  return [lead.name, lead.email, lead.phone, lead.country].every(
    (value) => typeof value === "string" && value.trim().length > 0
  );
}

export function buildLeadEmailHtml({
  lead,
  ip,
  chatHistory,
  capturedAt,
}: {
  lead: LeadDetails;
  ip: string;
  chatHistory: string;
  capturedAt: string;
}): string {
  return `<h2>New lead captured via chatbot</h2>
<table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
  <tr><td style="padding:6px 12px;font-weight:bold;background:#f4f4f4">Name</td><td style="padding:6px 12px">${displayValue(lead.name)}</td></tr>
  <tr><td style="padding:6px 12px;font-weight:bold;background:#f4f4f4">Email</td><td style="padding:6px 12px">${displayValue(lead.email)}</td></tr>
  <tr><td style="padding:6px 12px;font-weight:bold;background:#f4f4f4">Phone</td><td style="padding:6px 12px">${displayValue(lead.phone)}</td></tr>
  <tr><td style="padding:6px 12px;font-weight:bold;background:#f4f4f4">Country</td><td style="padding:6px 12px">${displayValue(lead.country)}</td></tr>
  <tr><td style="padding:6px 12px;font-weight:bold;background:#f4f4f4">IP</td><td style="padding:6px 12px">${escapeHtml(ip)}</td></tr>
  <tr><td style="padding:6px 12px;font-weight:bold;background:#f4f4f4">Captured at</td><td style="padding:6px 12px">${escapeHtml(capturedAt)}</td></tr>
</table>
<hr />
<h3>Full Conversation</h3>
<pre style="background:#f4f4f4;padding:12px;border-radius:6px;white-space:pre-wrap;font-family:Menlo,monospace;font-size:13px">${escapeHtml(chatHistory)}</pre>`;
}
