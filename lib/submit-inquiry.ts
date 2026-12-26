export type InquirySubmission = {
  name: string;
  phone?: string;
  email?: string;
  message: string;
  type: "proposal" | "consultation" | "audit_report";
  consentGiven: boolean;
  marketingConsent: boolean;
};

export type StoredLead = {
  name: string;
  phone: string;
  message: string;
  type: "proposal" | "consultation";
};

export function parseStoredLead(value: unknown): StoredLead | null {
  if (!value || typeof value !== "object") return null;
  const lead = value as Record<string, unknown>;
  if (
    typeof lead.name !== "string" || !lead.name.trim() || lead.name.length > 100 ||
    typeof lead.phone !== "string" || !lead.phone.trim() || lead.phone.length > 30 ||
    typeof lead.message !== "string" || !lead.message.trim() || lead.message.length > 4000
  ) {
    return null;
  }
  return {
    name: lead.name,
    phone: lead.phone,
    message: lead.message,
    type: lead.type === "consultation" ? "consultation" : "proposal",
  };
}

export async function submitInquiry(payload: InquirySubmission): Promise<void> {
  const response = await fetch("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (response.ok) return;

  const body = (await response.json().catch(() => null)) as { error?: unknown } | null;
  throw new Error(
    typeof body?.error === "string"
      ? body.error
      : "We could not deliver your enquiry. Please try again or use WhatsApp."
  );
}
