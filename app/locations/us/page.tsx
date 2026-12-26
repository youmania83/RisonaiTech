import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, ShieldCheck } from "lucide-react";
import {
  breadcrumbSchema,
  faqSchemaFromPairs,
  graph,
  serviceSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "AI Automation & Offshore Engineering for US Teams | Rison AI Tech",
  },
  description:
    "India-based remote AI engineering for US startups and enterprises. Custom autonomous agents, n8n workflows, RAG chatbots, and SaaS platforms from $1,000.",
  alternates: { canonical: "/locations/us" },
  openGraph: {
    title: "AI Automation & Offshore Engineering for US Teams | Rison AI Tech",
    description:
      "Production AI workflows, autonomous agents, and SaaS builds delivered remotely to US teams with time-zone overlap, fixed pricing, and 100% IP ownership.",
    url: "https://risonaitech.com/locations/us",
    images: [
      { url: "https://risonaitech.com/opengraph-image", width: 1200, height: 630 },
    ],
  },
};

const usFocusAreas = [
  {
    title: "B2B SaaS & FinTech AI Copilots",
    body: "Custom LangGraph multi-agent orchestration, internal support deflection, SOC2/GDPR-conscious VPC vector storage, and automated onboarding pipelines for seed-to-Series B software teams.",
  },
  {
    title: "Logistics, Energy & Industrial Operations",
    body: "High-volume OCR document extraction, freight/vendor reconciliation in n8n, automated dispatching webhooks, and ERP synchronization across NetSuite, HubSpot, and Salesforce.",
  },
  {
    title: "Healthcare & Clinic Scheduling Agents",
    body: "Automated patient intake workflows, appointment reminders, and voice AI callback callers built with strict access isolation inside your US cloud infrastructure.",
  },
  {
    title: "Lead Qualification & CRM Architecture",
    body: "Sub-60-second inbound web and SMS/WhatsApp triage that scores buyer intent, updates HubSpot or Pipedrive deals, and books calendar meetings directly for US sales reps.",
  },
];

const usFaqs = [
  {
    q: "Where is Rison AI Tech located and how do you work with US companies?",
    a: "Rison AI Tech is headquartered in Panipat / Delhi NCR, India (GSTIN: 06CDBPS8926D2ZE). All US engagements are delivered remotely with async Slack/Linear reporting, overlapping EST/CST/PST sprint calls, and direct access to our senior engineers.",
  },
  {
    q: "How much does a typical US AI automation or SaaS engagement cost?",
    a: "Targeted workflow or chatbot deployments start from $1,000, multi-system CRM and RAG pipelines range between $2,500 and $8,000, and custom multi-tenant SaaS builds start from $4,000 with fixed milestone pricing.",
  },
  {
    q: "Do US clients keep 100% intellectual property and cloud ownership?",
    a: "Yes. Every repository, database schema, vector store, and n8n workflow is deployed directly inside your AWS, GCP, Azure, or Vercel account, with full source code ownership transferred on completion.",
  },
  {
    q: "Which US metro markets do you support?",
    a: "We work with startups and mid-market companies nationwide, including dedicated service coverage for Los Angeles, New York, New Jersey, Houston, Austin, Chicago, Seattle, and the San Francisco Bay Area.",
  },
];

const pageSchema = graph(
  breadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "United States", url: "/locations/us" },
  ]),
  serviceSchema({
    id: "ai-automation-us",
    name: "AI Automation & Engineering Services for US Teams",
    serviceType: "Enterprise AI Automation & SaaS Engineering",
    description:
      "Remote AI workflow automation, autonomous agents, RAG chatbots, and custom SaaS platforms delivered from India to US businesses.",
    url: "/locations/us",
    priceRange: "$1,000 – $25,000",
    priceCurrency: "USD",
    areaServed: ["United States"],
  }),
  faqSchemaFromPairs(usFaqs)
);

export default function USLocationsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <section className="pb-16 pt-36 bg-grid" style={{ backgroundColor: "var(--bg)" }}>
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <span className="label-pill mb-5 inline-flex items-center gap-1.5">
              <Globe2 size={12} /> United States · Remote Global Delivery
            </span>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-brand-dark sm:text-6xl">
              AI Automation &amp; SaaS Engineering{" "}
              <span className="grad-text">for US Teams</span>
            </h1>
            <p className="mt-5 text-lg text-brand-gray leading-relaxed">
              Partner directly with Rison AI Tech&apos;s India-based senior engineering team. We design and ship autonomous AI agents, n8n integrations, and multi-tenant SaaS systems with fixed-scope sprints and full US IP ownership.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                Book a Strategy Session <ArrowRight size={16} />
              </Link>
              <Link href="/case-studies" className="btn-outline inline-flex items-center gap-2">
                Inspect System Architecture
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 border-y border-slate-200/70" style={{ backgroundColor: "var(--bg-secondary)" }}>
        <div className="container-site">
          <div className="mx-auto max-w-5xl grid gap-6 md:grid-cols-2">
            {usFocusAreas.map((item) => (
              <div key={item.title} className="card-base p-7 bg-white">
                <CheckCircle2 className="text-brand-purple mb-3" size={20} />
                <h2 className="font-display text-xl font-bold text-slate-900">{item.title}</h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: "var(--bg)" }}>
        <div className="container-site">
          <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-600 mb-3">
              <ShieldCheck size={15} /> Active US City Coverage
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Serving founder-led startups and enterprise teams across California, Texas, New York, Illinois, and Washington — including dedicated architecture guides for{" "}
              <Link href="/los-angeles" className="text-indigo-600 underline">Los Angeles</Link>,{" "}
              <Link href="/new-york" className="text-indigo-600 underline">New York</Link>,{" "}
              <Link href="/new-jersey" className="text-indigo-600 underline">New Jersey</Link>, and{" "}
              <Link href="/houston" className="text-indigo-600 underline">Houston</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-slate-200/70" style={{ backgroundColor: "var(--bg-secondary)" }}>
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-slate-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {usFaqs.map((faq) => (
                <div key={faq.q} className="card-base bg-white p-6">
                  <h3 className="font-bold text-slate-900 text-base">{faq.q}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
