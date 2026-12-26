import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

import Reveal from "@/components/Reveal";
import { services } from "@/lib/constants";
import CTA from "@/components/CTA";
import ServiceIcon from "@/components/ServiceIcon";
import { breadcrumbSchema, graph } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "AI & Software Services for Indian Businesses | Rison AI Tech" },
  description:
    "Rison AI Tech offers enterprise AI services: AI automation, AI agent development, AI search visibility (AEO & GEO), CRM solutions, AI chatbots, website development, and WhatsApp automation. Fixed-price, full code ownership.",
  alternates: { canonical: "/services" },
  authors: [{ name: "Yogesh Kumar Wadhwa", url: "https://risonaitech.com/about" }],
  openGraph: {
    title: "Services | Rison AI Tech — AI Automation, AI Agents & CRM Development",
    description:
      "AI automation, AI agent development, AI-powered resume screening, CRM solutions, AI chatbots, websites, and WhatsApp automation. Seven core disciplines, one team.",
    url: "https://risonaitech.com/services",
    images: [{ url: "https://risonaitech.com/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "7 AI & Software Services | Rison AI Tech India",
    description: "AI automation, AI agents, AI-powered resume screening, CRM, chatbots, WhatsApp automation, websites. Fixed-price. Full code ownership. Starting ₹20,000.",
    images: ["https://risonaitech.com/opengraph-image"],
  },
};

const servicesPageSchema = graph(
  breadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
  ]),
);

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesPageSchema) }}
      />

      {/* Header */}
      <section className="pb-16 pt-36 bg-grid border-b border-slate-200/50" style={{ backgroundColor: "var(--bg)" }}>
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <span className="label-pill mb-5 inline-flex">Services</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1
                className="font-display text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl"
              >
                Everything you need to{" "}
                <span className="grad-text">ship great products</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 text-xl text-slate-500">
                Seven core disciplines. One team. End-to-end ownership.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Service detail cards */}
      <section className="py-20" style={{ backgroundColor: "var(--bg-secondary)" }}>
        <div className="container-site">
          <div className="flex flex-col gap-8">
            {services.map((service, i) => {
              return (
                <Reveal delay={i * 0.08} key={service.id}>
                  <div className="service-card card-base overflow-hidden">
                    <div className="flex flex-col gap-0 lg:flex-row">
                      {/* Premium service icon */}
                      <div
                        className="flex items-center justify-center p-10 lg:w-[240px]"
                        style={{ background: "rgba(79,70,229,0.03)", borderRight: "1px solid var(--border)" }}
                      >
                        <ServiceIcon serviceId={service.id} />
                      </div>

                      {/* Content */}
                      <div className="flex flex-col justify-center p-8 lg:flex-1 lg:p-10">
                        <h2
                          className="font-display mt-2 text-2xl font-bold text-slate-900 sm:text-3xl"
                        >
                          {service.title}
                        </h2>
                        <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
                          {service.description}
                        </p>
                        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                          {service.bullets.map((b) => (
                            <li className="flex items-center gap-2 text-sm text-slate-600" key={b}>
                              <CheckCircle2 className="flex-shrink-0 text-brand-purple" size={14} />
                              {b}
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                          {service.price && (
                            <span className="text-xs font-semibold text-slate-500">
                              {service.price}
                            </span>
                          )}
                          <Link
                            href={service.id === "managed-ai-services" ? "/#managed-services" : `/services/${service.id}`}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition-colors hover:text-[#2563EB] ml-auto"
                          >
                            Explore {service.title} <ArrowRight size={14} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

