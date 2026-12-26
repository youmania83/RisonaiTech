import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import Reveal from "@/components/Reveal";
import { products } from "@/lib/constants";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: { absolute: "Our Products — DocBooking & Expreality | Rison AI Tech" },
  description:
    "DocBooking (AI clinic management SaaS) and Expreality (real estate intelligence platform) engineered and shipped in-house by Rison AI Tech.",
  alternates: { canonical: "/products" },
  authors: [{ name: "Yogesh Kumar Wadhwa", url: "https://risonaitech.com/about" }],
  openGraph: {
    title: "Products | Rison AI Tech — DocBooking & Expreality",
    description:
      "In-house products we designed, engineered, and launched — demonstrating what we build for clients.",
    url: "https://risonaitech.com/products",
    images: [{ url: "https://risonaitech.com/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Products | Rison AI Tech — DocBooking & Expreality",
    description: "DocBooking (AI clinic SaaS) + Expreality (property intelligence). Built in-house, shipped to production.",
    images: ["https://risonaitech.com/opengraph-image"],
  },
};

const productsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://risonaitech.com/products#docbooking",
      name: "DocBooking",
      applicationCategory: "HealthApplication",
      operatingSystem: "Web",
      url: "https://docbooking.in",
      description:
        "AI healthcare clinic booking, patient intake, and WhatsApp follow-up SaaS platform engineered in-house by Rison AI Tech.",
      creator: {
        "@type": "Organization",
        "@id": "https://risonaitech.com/#organization",
        name: "Rison AI Tech",
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://risonaitech.com/products#expreality",
      name: "Expreality",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: "https://risonaitech.com/products",
      description:
        "Real estate intelligence and AI location-scoring SaaS platform built for residential and commercial brokerage workflows.",
      creator: {
        "@type": "Organization",
        "@id": "https://risonaitech.com/#organization",
        name: "Rison AI Tech",
      },
    },
  ],
};

export default function ProductsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsSchema) }}
      />
      {/* Header */}
      <section className="pb-16 pt-36 bg-mesh" style={{ backgroundColor: "#05070F" }}>
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <span className="label-pill mb-5 inline-flex">Products</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1
                className="font-display text-5xl font-extrabold tracking-tight text-brand-dark sm:text-6xl"
              >
                Built in-house.{" "}
                <span className="grad-text">Shipped to production.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 text-xl text-brand-gray">
                Products we&apos;ve designed, engineered, and launched — demonstrating
                what we can do for you.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="py-20" style={{ backgroundColor: "#090C18" }}>
        <div className="container-site">
          <div className="grid gap-8 md:grid-cols-2">
            {products.map((product, i) => {
              const Icon = product.icon;
              return (
                <Reveal delay={i * 0.1} key={product.id}>
                  <div className="card-base group flex flex-col overflow-hidden h-full">
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        alt={product.title}
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        fill
                        priority={i === 0}
                        quality={70}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        src={product.image}
                      />
                      <div
                        className="absolute inset-0 opacity-30"
                        style={{ background: product.color }}
                      />
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col p-8">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-white"
                          style={{ background: product.color }}
                        >
                          <Icon size={16} />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-brand-subtle">
                          {product.subtitle}
                        </span>
                      </div>
                      <h2
                        className="font-display mt-4 text-2xl font-bold text-brand-dark"
                      >
                        {product.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-brand-gray">
                        {product.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {product.tags.map((tag) => (
                          <span
                            className="rounded-full px-3 py-1 text-xs font-medium"
                            key={tag}
                            style={{ background: `${product.color}20`, color: product.textLight || product.color }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="mt-6 flex-1" />
                      <Link
                        href={`/case-studies#${product.id}`}
                        className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-70"
                        aria-label={`View technical architecture and case study for ${product.title}`}
                        style={{ color: product.textLight || product.color }}
                      >
                        <span>View Architecture &amp; Case Study</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engineering Standards Across In-House Platforms */}
      <section className="py-16 border-t border-white/10" style={{ backgroundColor: "#05070F" }}>
        <div className="container-site">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              How Our Production Platforms Prove Client Delivery
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              Rather than building speculative prototypes, Rison AI Tech runs commercial SaaS platforms in production before adapting the underlying architecture for enterprise clients. Every client platform inherits battle-tested patterns for authentication, multi-tenant data isolation, webhook reliability, WhatsApp Business API messaging, and LLM retrieval guardrails.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-bold text-white">DocBooking — Healthcare SaaS Architecture</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Multi-clinic scheduling, automated patient pre-intake via WhatsApp, appointment reminder workflows, and clinic operations dashboards engineered for active medical practices in India.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-bold text-white">Expreality — PropTech Intelligence Stack</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  AI-assisted micro-market scoring, structured property data indexing, instant buyer lead triage, and automated CRM synchronization built for high-volume real estate teams.
                </p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/case-studies" className="btn-outline text-sm">
                Read Architecture Case Studies
              </Link>
              <Link href="/services/saas-development" className="btn-outline text-sm">
                Custom SaaS Engineering Services
              </Link>
              <Link href="/tools/ai-search-audit" className="btn-outline text-sm">
                Try Free AI Search Visibility Tool
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

