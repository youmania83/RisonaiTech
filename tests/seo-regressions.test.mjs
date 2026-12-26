import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import robots from "../app/robots.ts";
import sitemap from "../app/sitemap.ts";
import { articleSchema, serviceSchema } from "../lib/seo.ts";

function serviceArgs(overrides = {}) {
  return {
    id: "test-service",
    name: "Test Service",
    serviceType: "AI Automation",
    description: "Regression fixture",
    url: "/services/test-service",
    priceRange: "$1,000 – $25,000",
    ...overrides,
  };
}

test("article schema attributes authorship to the founder and always includes an image", () => {
  const schema = articleSchema({
    title: "Regression Article",
    description: "Regression fixture",
    url: "/blog/regression-article",
    datePublished: "2026-12-26",
  });

  assert.deepEqual(schema.author, {
    "@type": "Person",
    "@id": "https://risonaitech.com/#founder",
    name: "Yogesh Kumar Wadhwa",
    url: "https://risonaitech.com/about",
  });
  assert.deepEqual(schema.image, {
    "@type": "ImageObject",
    url: "https://risonaitech.com/opengraph-image",
    width: 1200,
    height: 630,
  });
});

test("service schema emits cities as City and countries as Country", () => {
  const schema = serviceSchema(serviceArgs({
    areaServed: [
      "India",
      "Delhi",
      "Gurgaon",
      "Noida",
      "Panipat",
      "Mumbai",
      "Bengaluru",
      "United States",
    ],
  }));
  const typesByName = Object.fromEntries(schema.areaServed.map((area) => [area.name, area["@type"]]));

  assert.equal(typesByName.India, "Country");
  for (const city of ["Delhi", "Gurgaon", "Noida", "Panipat", "Mumbai", "Bengaluru"]) {
    assert.equal(typesByName[city], "City");
  }
  assert.equal(typesByName["United States"], "Country");
});

test("service schema applies its explicit currency to main and catalog offers", () => {
  const schema = serviceSchema(serviceArgs({
    priceCurrency: "USD",
    offers: [
      { name: "Package A", description: "Fixture A", price: "1000" },
      { name: "Package B", description: "Fixture B", price: "2500" },
    ],
  }));

  assert.equal(schema.offers.priceCurrency, "USD");
  assert.deepEqual(
    schema.hasOfferCatalog.itemListElement.map((offer) => offer.priceCurrency),
    ["USD", "USD"],
  );
});

test("robots allows thank-you crawling so page-level noindex can be observed", () => {
  const rules = Array.isArray(robots().rules) ? robots().rules : [robots().rules];
  for (const rule of rules) {
    const disallowed = Array.isArray(rule.disallow) ? rule.disallow : [rule.disallow];
    assert.equal(disallowed.includes("/thank-you"), false);
  }
});

test("sitemap excludes thank-you and does not derive lastmod from filesystem mtimes", () => {
  const entries = sitemap();
  assert.equal(entries.some((entry) => entry.url.endsWith("/thank-you")), false);
  assert.equal(entries.every((entry) => !("lastModified" in entry)), true);
});

test("resume-screening metadata matches its current starting price", async () => {
  const source = await readFile(new URL("../app/services/resume-screening/page.tsx", import.meta.url), "utf8");
  assert.equal(source.includes("From ₹35,000"), false);
  assert.equal(source.includes("From ₹90,000"), true);
});

test("location schema callers forward their configured currencies", async () => {
  const generator = await readFile(new URL("../scripts/generate-locations.js", import.meta.url), "utf8");
  const usPage = await readFile(new URL("../app/locations/us/page.tsx", import.meta.url), "utf8");
  assert.match(generator, /priceCurrency:\s*"\$\{currencyString\}"/);
  assert.match(usPage, /priceCurrency:\s*"USD"/);
});
