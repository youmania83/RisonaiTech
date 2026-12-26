import assert from "node:assert/strict";
import test from "node:test";

import { POST as submitInquiry } from "../app/api/inquiries/route.ts";
import * as auditRoute from "../app/api/ai-audit/route.ts";
import { GET as testEmail } from "../app/api/test-email/route.ts";
import { POST as sendChat } from "../app/api/chat/route.ts";
import { assertPublicUrl } from "../lib/ai-audit-security.ts";
import { buildLeadEmailHtml, isCompleteLead } from "../lib/chat-lead.ts";

const { POST: runAudit } = auditRoute;

function postJson(path, body) {
  return new Request(`http://localhost${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

function withoutSmtpCredentials(t) {
  const user = process.env.GMAIL_USER;
  const password = process.env.GMAIL_APP_PASSWORD;
  delete process.env.GMAIL_USER;
  delete process.env.GMAIL_APP_PASSWORD;
  t.after(() => {
    if (user === undefined) delete process.env.GMAIL_USER;
    else process.env.GMAIL_USER = user;
    if (password === undefined) delete process.env.GMAIL_APP_PASSWORD;
    else process.env.GMAIL_APP_PASSWORD = password;
  });
}

test("inquiries require explicit processing consent", async () => {
  const response = await submitInquiry(postJson("/api/inquiries", {
    name: "Regression Fixture",
    phone: "+919876543210",
    message: "Synthetic validation request; do not deliver.",
  }));
  assert.equal(response.status, 400);
});

test("inquiries reject malformed JSON as a client error", async () => {
  const response = await submitInquiry(postJson("/api/inquiries", "{not-json"));
  assert.equal(response.status, 400);
});

test("inquiries reject oversized fields instead of silently truncating them", async (t) => {
  withoutSmtpCredentials(t);
  const response = await submitInquiry(postJson("/api/inquiries", {
    name: "x".repeat(101),
    phone: "+919876543210",
    message: "Synthetic validation request; do not deliver.",
    consentGiven: true,
  }));
  assert.equal(response.status, 400);
});

test("inquiries never report success when delivery is not configured", async (t) => {
  withoutSmtpCredentials(t);
  const response = await submitInquiry(postJson("/api/inquiries", {
    name: "Regression Fixture",
    phone: "+919876543210",
    message: "Synthetic validation request; do not deliver.",
    consentGiven: true,
  }));
  assert.equal(response.status, 503);
  const body = await response.json();
  assert.equal(body.success, false);
});

test("the public email-test route cannot trigger email", async (t) => {
  withoutSmtpCredentials(t);
  const response = await testEmail();
  assert.equal(response.status, 404);
});

test("contact submissions reject failed delivery instead of reporting success", async (t) => {
  const { submitInquiry } = await import("../lib/submit-inquiry.ts").catch(() => ({}));
  assert.equal(typeof submitInquiry, "function");
  const previousFetch = globalThis.fetch;
  globalThis.fetch = async () => Response.json(
    { error: "We could not deliver your enquiry right now." },
    { status: 503 },
  );
  t.after(() => {
    globalThis.fetch = previousFetch;
  });

  await assert.rejects(
    submitInquiry({
      name: "Regression Fixture",
      phone: "+919876543210",
      message: "Synthetic validation request; do not deliver.",
      type: "proposal",
      consentGiven: true,
      marketingConsent: false,
    }),
    /could not deliver/i,
  );
});

test("contact submissions resolve only after confirmed delivery", async (t) => {
  const { submitInquiry } = await import("../lib/submit-inquiry.ts").catch(() => ({}));
  assert.equal(typeof submitInquiry, "function");
  const previousFetch = globalThis.fetch;
  let requestBody;
  globalThis.fetch = async (_input, init) => {
    requestBody = JSON.parse(String(init?.body));
    return Response.json({ success: true });
  };
  t.after(() => {
    globalThis.fetch = previousFetch;
  });

  await submitInquiry({
    name: "Regression Fixture",
    phone: "+919876543210",
    message: "Synthetic validation request; do not deliver.",
    type: "proposal",
    consentGiven: true,
    marketingConsent: false,
  });
  assert.equal(requestBody.consentGiven, true);
});

test("thank-you submissions require a complete stored lead", async () => {
  const { parseStoredLead } = await import("../lib/submit-inquiry.ts");
  assert.equal(typeof parseStoredLead, "function");
  assert.equal(parseStoredLead(null), null);
  assert.equal(parseStoredLead({ name: "Regression Fixture" }), null);
  assert.deepEqual(parseStoredLead({
    name: "Regression Fixture",
    phone: "+919876543210",
    message: "Synthetic validation request; do not deliver.",
    type: "consultation",
  }), {
    name: "Regression Fixture",
    phone: "+919876543210",
    message: "Synthetic validation request; do not deliver.",
    type: "consultation",
  });
});

test("AI audit rejects a direct private-network target before fetching", async (t) => {
  const previousKey = process.env.DEEPSEEK_API_KEY;
  const previousFetch = globalThis.fetch;
  let fetchCalls = 0;
  process.env.DEEPSEEK_API_KEY = "synthetic-key";
  globalThis.fetch = async () => {
    fetchCalls += 1;
    return new Response("unexpected outbound request", { status: 500 });
  };
  t.after(() => {
    globalThis.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.DEEPSEEK_API_KEY;
    else process.env.DEEPSEEK_API_KEY = previousKey;
  });

  const response = await runAudit(postJson("/api/ai-audit", {
    query: "http://127.0.0.1:8080",
  }));
  assert.equal(response.status, 400);
  assert.equal(fetchCalls, 0);
});

test("AI audit rejects hostnames that resolve to any private address", async () => {
  assert.equal(typeof assertPublicUrl, "function");
  await assert.rejects(
    assertPublicUrl("https://public-looking.example", async () => [
      { address: "93.184.216.34", family: 4 },
      { address: "10.0.0.8", family: 4 },
    ]),
    /public/i,
  );
});

test("AI audit accepts a publicly routable resolved address", async () => {
  assert.equal(typeof assertPublicUrl, "function");
  await assert.doesNotReject(
    assertPublicUrl("https://public-looking.example", async () => [
      { address: "93.184.216.34", family: 4 },
    ]),
  );
});

test("AI audit never follows evidence redirects to private addresses", async (t) => {
  const previousKey = process.env.DEEPSEEK_API_KEY;
  const previousFetch = globalThis.fetch;
  let privateFetches = 0;
  process.env.DEEPSEEK_API_KEY = "synthetic-key";
  globalThis.fetch = async (input, init = {}) => {
    const url = String(input);
    if (url === "https://93.184.216.34/") {
      if (init.redirect === "manual") {
        return new Response(null, {
          status: 302,
          headers: { Location: "http://127.0.0.1/" },
        });
      }
      privateFetches += 1;
      return new Response("<html><title>Private target</title></html>", { status: 200 });
    }
    if (url.startsWith("https://93.184.216.34/")) {
      return new Response("not found", { status: 404 });
    }
    if (url === "https://api.deepseek.com/v1/chat/completions") {
      return Response.json({ choices: [{ message: { content: "{}" } }] });
    }
    throw new Error(`Unexpected outbound request: ${url}`);
  };
  t.after(() => {
    globalThis.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.DEEPSEEK_API_KEY;
    else process.env.DEEPSEEK_API_KEY = previousKey;
  });

  const response = await runAudit(postJson("/api/ai-audit", {
    query: "https://93.184.216.34",
  }));
  assert.equal(response.status, 200);
  assert.equal(privateFetches, 0);
});

test("AI audit does not expose upstream provider error details", async (t) => {
  const previousKey = process.env.DEEPSEEK_API_KEY;
  const previousFetch = globalThis.fetch;
  process.env.DEEPSEEK_API_KEY = "synthetic-key";
  globalThis.fetch = async () => new Response("sensitive-provider-detail", { status: 500 });
  t.after(() => {
    globalThis.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.DEEPSEEK_API_KEY;
    else process.env.DEEPSEEK_API_KEY = previousKey;
  });

  const response = await runAudit(postJson("/api/ai-audit", {
    query: "Regression Fixture",
  }));
  assert.equal(response.status, 500);
  const body = await response.json();
  assert.equal(body.error, "Audit failed.");
  assert.equal("detail" in body, false);
});

test("chat rejects malformed message collections before invoking the model", async () => {
  const response = await sendChat(postJson("/api/chat", { messages: {} }));
  assert.equal(response.status, 400);
});

test("chat bounds message count before invoking the model", async () => {
  const messages = Array.from({ length: 21 }, () => ({ role: "user", content: "hello" }));
  const response = await sendChat(postJson("/api/chat", { messages }));
  assert.equal(response.status, 400);
});

test("chat lead notifications require name, email, phone, and country", () => {
  assert.equal(typeof isCompleteLead, "function");
  assert.equal(isCompleteLead({
    name: "Regression Fixture",
    email: "person@company.com",
    phone: null,
    country: "India",
  }), false);
  assert.equal(isCompleteLead({
    name: "Regression Fixture",
    email: "person@company.com",
    phone: "+919876543210",
    country: "India",
  }), true);
});

test("chat notification HTML escapes every untrusted field", () => {
  assert.equal(typeof buildLeadEmailHtml, "function");
  const html = buildLeadEmailHtml({
    lead: {
      name: "<img src=x onerror=alert(1)>",
      email: "person@company.com",
      phone: "+919876543210",
      country: "India",
    },
    ip: "<script>alert(1)</script>",
    chatHistory: "USER: <b>fixture</b>",
    capturedAt: "2026-12-26T00:00:00.000Z",
  });
  assert.equal(html.includes("<img src=x"), false);
  assert.equal(html.includes("<script>"), false);
  assert.equal(html.includes("USER: <b>fixture</b>"), false);
  assert.match(html, /&lt;img src=x/);
});
