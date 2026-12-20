import type { MetadataRoute } from "next";

const BASE_URL = "https://risonaitech.com";

const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "GoogleOther",
  "cohere-ai",
  "Applebot-Extended",
  "YouBot",
  "DuckAssistBot",
  "Meta-ExternalAgent",
  "MistralAI-User",
];

export default function robots(): MetadataRoute.Robots {
  const rules = [
    {
      userAgent: "*",
      allow: "/",
      disallow: ["/thank-you"],
    },
    ...AI_CRAWLERS.map((crawler) => ({
      userAgent: crawler,
      allow: "/",
      disallow: ["/thank-you"],
    })),
  ];

  return {
    rules,
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
