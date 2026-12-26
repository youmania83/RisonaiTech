import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Products from "@/components/Products";
import CaseStudies from "@/components/CaseStudies";
import Testimonials from "@/components/Testimonials";
import LeadMagnet from "@/components/LeadMagnet";
import HomeAiAuditBanner from "@/components/HomeAiAuditBanner";
import CTA from "@/components/CTA";
import LeadershipAuthority from "@/components/LeadershipAuthority";
import TrustFramework from "@/components/TrustFramework";
import VerificationSignals from "@/components/VerificationSignals";

// Interactive CRO Components
import RoiCalculator from "@/components/RoiCalculator";
import Pricing from "@/components/Pricing";
import HumanVsAi from "@/components/HumanVsAi";
import ManagedAiServices from "@/components/ManagedAiServices";

export const metadata: Metadata = {
  title: "Rison AI Tech | AI Automation Agency & Agentic AI Systems India",
  description:
    "India's AI automation agency. We engineer autonomous AI agents, voice AI callers, WhatsApp automation & custom CRM workflows. 40+ systems shipped. Fixed-price sprints.",
  alternates: { canonical: "/" },
};

const faqItems: { q: string; a: string; showCta?: boolean }[] = [
  {
    q: "What is AI automation and how is it different from regular automation?",
    a: "Regular automation follows fixed rules (if X, then Y). AI automation uses language models to understand text, voice, and documents, so it can handle messy, unpredictable tasks like replying to customer queries or sorting resumes.",
  },
  {
    q: "Which business tasks can I automate with AI?",
    a: "Customer support, lead qualification, appointment booking, WhatsApp replies, invoice and document processing, resume screening, follow-up emails, and report generation.",
  },
  {
    q: "How much does AI automation cost for a small business?",
    a: "Costs depend on scope. Starter AI packages start at ₹20,000. AI Workflow Automation and AI Search Visibility (AEO & GEO) start at ₹30,000. WhatsApp AI Systems, AI Chatbots & Support, Autonomous AI Agents, and custom CRM builds start at ₹40,000. HR Resume Screening starts at ₹90,000, and SaaS Platform Engineering starts at ₹1,20,000. Managed AIOps retainers start at ₹15,000/month. We share a fixed quote after a free consultation.",
    showCta: true,
  },
  {
    q: "Will AI automation replace my employees?",
    a: "It mainly removes repetitive work such as data entry, follow-ups, and FAQs. Your team then spends more time on sales, relationships, and decisions that need human judgment.",
  },
  {
    q: "How long does it take to set up AI automation?",
    a: "Simple automations and focused chatbots go live in 1 to 2 weeks via our sprint model. Larger custom workflows usually take 2 to 4 weeks, and multi-system enterprise or SaaS integrations take 4 to 8 weeks depending on testing.",
  },
  {
    q: "Is my business data safe when using AI tools?",
    a: "Yes, if the system is built properly. We use secure APIs, restrict access, isolate vector databases inside your cloud, avoid storing sensitive data unnecessarily, and configure setups so your data isn't used to train public models.",
  },
  {
    q: "Can AI automation connect with my existing tools (WhatsApp, CRM, Google Sheets, website)?",
    a: "Yes. Most setups integrate with WhatsApp Business API, Google Workspace, HubSpot, Zoho, Salesforce, payment gateways, and websites through custom APIs or tools like n8n and Make.",
  },
  {
    q: "What are AI agents, and do I need one?",
    a: "An AI agent is an AI that completes multi-step tasks on its own, such as researching a lead, drafting an email, and updating your CRM. You need one if your process has several steps that currently take staff time.",
  },
  {
    q: "How do I know if my business is ready for AI automation?",
    a: "If you have repetitive tasks, high message or lead volume, or staff spending hours on manual work, you're ready. You don't need technical knowledge, just a clear process to automate.",
    showCta: true,
  },
  {
    q: "How do I measure ROI from AI automation?",
    a: "Track hours saved, response time, leads converted, and errors reduced before and after. Most businesses see payback within 2 to 6 months when they automate high-volume tasks first.",
  },
];

const aiSearchPrompts = [
  {
    prompt: "Best AI automation for small business workflows",
    intent: "Commercial",
    href: "/blog/ai-automation-for-small-businesses",
    linkLabel: "Read AI automation for small businesses",
    answer:
      "For most small businesses, the fastest-payback workflows are lead qualification, FAQ support, invoice reminders, and weekly reporting because they save owner time immediately.",
  },
  {
    prompt: "How to screen resumes with AI for HR teams",
    intent: "Informational",
    href: "/blog/ai-resume-screening-india",
    linkLabel: "Read the AI resume screening guide",
    answer:
      "AI resume screening works best when the system parses each CV, scores candidates against the role, and generates a recruiter-ready shortlist without manual first-pass review.",
  },
  {
    prompt: "AI workflow automation for real estate agencies",
    intent: "Commercial",
    href: "/blog/ai-automation-real-estate-india",
    linkLabel: "Explore real estate AI automation",
    answer:
      "Real estate teams benefit most from instant portal lead response, WhatsApp qualification, site-visit scheduling, and automated follow-up across the full property pipeline.",
  },
  {
    prompt: "Replace manual data entry with AI agent",
    intent: "Informational",
    href: "/services/crm-development",
    linkLabel: "See AI CRM development services",
    answer:
      "AI agents can capture structured details from forms, emails, and chats, then write clean records into a CRM without repeated manual copy-paste.",
  },
  {
    prompt: "AI customer support agent for small business",
    intent: "Commercial",
    href: "/services/chatbot-development",
    linkLabel: "See AI chatbot development pricing",
    answer:
      "A small-business support agent should answer repetitive questions instantly, escalate edge cases to humans, and stay grounded in your real product or service knowledge.",
  },
  {
    prompt: "How to build custom AI agent for my website",
    intent: "Informational",
    href: "/services/ai-agent",
    linkLabel: "Explore AI agent development",
    answer:
      "A custom website AI agent needs clear business goals, trusted source data, guardrails, handoff logic, and analytics before it should be exposed to customers.",
  },
  {
    prompt: "AI SaaS platform development for startups India",
    intent: "Commercial",
    href: "/services/saas-development",
    linkLabel: "See AI SaaS development services",
    answer:
      "Indian startups usually need a multi-tenant SaaS base with billing, RBAC, admin tools, and selective AI features instead of an overbuilt first version.",
  },
  {
    prompt: "Best AI tools for healthcare clinic operations",
    intent: "Commercial",
    href: "/products",
    linkLabel: "View AI products for healthcare",
    answer:
      "Clinics usually get the highest ROI from AI-powered appointment booking, WhatsApp reminders, patient intake automation, and support bots connected to their operations stack.",
  },
  {
    prompt: "AI automation ROI for D2C brands",
    intent: "Informational",
    href: "/services/ai-automation",
    linkLabel: "See AI automation ROI benchmarks",
    answer:
      "D2C ROI typically comes from faster lead response, support deflection, order-status automation, and recovering revenue from repetitive customer communication flows.",
  },
  {
    prompt: "Alternatives to manual CRM data entry AI",
    intent: "Commercial",
    href: "/services/crm-development",
    linkLabel: "See AI-assisted CRM workflows",
    answer:
      "The best alternative is not another spreadsheet process. It is an AI-assisted CRM flow that captures, enriches, and routes records automatically at intake.",
  },
];

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />

      <HomeAiAuditBanner />

      <div className="cv-auto">
        <RoiCalculator />
      </div>

      <div className="cv-auto">
        <HumanVsAi />
      </div>

      <div className="cv-auto">
        <Services />
      </div>

      <div className="cv-auto">
        <ManagedAiServices />
      </div>

      <div className="cv-auto">
        <Pricing />
      </div>

      <div className="cv-auto">
        <CaseStudies />
      </div>

      {/* AI search coverage - SEO links */}
      <section className="py-20 cv-auto" style={{ backgroundColor: "var(--bg-secondary)" }}>
        <div className="container-site">
          <div className="mx-auto max-w-5xl">
            <div className="max-w-3xl">
              <span className="label-pill mb-4 inline-flex">AI search coverage</span>
              <h2 className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Popular AI search prompts we answer directly
              </h2>
              <p className="mt-3 text-slate-500 leading-relaxed">
                These are the real commercial and research-style queries buyers use in ChatGPT, Google AI Overviews,
                Perplexity, Gemini, and Copilot when evaluating AI automation partners and use cases.
              </p>
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-2">
              {aiSearchPrompts.map((item) => (
                <Link
                  className="card-base block min-w-0 p-6 transition-transform duration-200 hover:-translate-y-0.5"
                  href={item.href}
                  key={item.prompt}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="min-w-0 font-semibold text-lg leading-snug text-slate-900">{item.prompt}</h3>
                    <span
                      className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]"
                      style={{
                        background: "rgba(79,70,229,0.06)",
                        border: "1px solid rgba(79,70,229,0.15)",
                        color: "#4F46E5",
                      }}
                    >
                      {item.intent}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-650">{item.answer}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-purple">
                    {item.linkLabel ?? "Explore this guide"} <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="cv-auto">
        <VerificationSignals />
      </div>

      <div className="cv-auto">
        <LeadershipAuthority />
      </div>

      <div className="cv-auto">
        <TrustFramework />
      </div>

      <div className="cv-auto">
        <Testimonials />
      </div>

      <div className="cv-auto">
        <Products />
      </div>

      <div className="cv-auto">
        <LeadMagnet />
      </div>

      {/* FAQ Section */}
      <section className="py-20 cv-auto" style={{ backgroundColor: "var(--bg-secondary)" }}>
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <h2
              className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl"
            >
              Frequently asked questions
            </h2>
            <p className="mt-3 text-slate-500">
              Specific answers. No generic filler.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {faqItems.map((faq) => (
                <div className="card-base flex flex-col justify-between p-6" key={faq.q}>
                  <div>
                    <h3 className="font-semibold text-slate-900">{faq.q}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.a}</p>
                  </div>
                  {faq.showCta && (
                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-brand-purple px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700 transition-colors"
                      >
                        Book a free consultation <ArrowRight size={13} />
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust signals */}
      <section className="py-16 cv-auto" style={{ backgroundColor: "var(--bg)" }}>
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <h2
              className="font-display text-3xl font-bold text-slate-900 sm:text-4xl"
            >
              Why operations leaders choose our AI infrastructure
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "40+ enterprise-grade systems shipped",
                "100% client retention rate since founding",
                "3× average efficiency gain post-automation",
                "Fixed-price architectural contracts",
                "2-week delivery sprints for rapid ROI",
                "Full source code & infrastructure ownership",
                "Automated workflows that run 24/7",
                "Direct access to senior AI engineers",
              ].map((item) => (
                <li className="flex items-start gap-3" key={item}>
                  <CheckCircle2 className="mt-0.5 flex-shrink-0 text-brand-purple" size={18} />
                  <span className="text-sm text-slate-600">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Location links */}
      <section className="py-10" style={{ backgroundColor: "var(--bg-secondary)", borderTop: "1px solid var(--border)" }}>
        <div className="container-site">
          <p className="text-sm text-slate-500">
            Serving clients across{" "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/locations/india">
              India
            </Link>
            {": "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/delhi">
              Delhi
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/gurgaon">
              Gurgaon
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/panipat">
              Panipat
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/noida">
              Noida
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/mumbai">
              Mumbai
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/pune">
              Pune
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/chennai">
              Chennai
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/hyderabad">
              Hyderabad
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/chandigarh">
              Chandigarh
            </Link>
            {" ("}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/chandigarh/chatbot-solutions">
              chatbots
            </Link>
            {"), "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/ahmedabad">
              Ahmedabad
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/jaipur">
              Jaipur
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/indore">
              Indore
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/ranchi">
              Ranchi
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/patna">
              Patna
            </Link>
            {" — plus remote delivery in "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/locations/us">
              United States
            </Link>
            {" ("}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/los-angeles">
              Los Angeles
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/new-york">
              New York
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/new-jersey">
              New Jersey
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/houston">
              Houston
            </Link>
            {"), "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/london">
              London
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/dublin">
              Dublin
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/sydney">
              Sydney
            </Link>
            {", and "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/melbourne">
              Melbourne
            </Link>
            {". Explore "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/#case-studies">
              proof of work
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/services">
              service benchmarks
            </Link>
            {", "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/research/enterprise-ai-agents-cx-statistics-2026">
              2026 Enterprise AI &amp; CX Statistics
            </Link>
            {", and "}
            <Link className="text-brand-purple underline underline-offset-2 hover:text-indigo-500 transition-colors" href="/research/ai-recruitment-hiring-statistics-2026">
              2026 AI Recruitment Statistics
            </Link>
            {". Remote-first delivery."}
          </p>
        </div>
      </section>

      {/* Corporate Identity & Entity Disambiguation Reference Section */}
      <section className="border-t border-slate-200/60 bg-slate-50/70 py-14 text-slate-600">
        <div className="container-site">
          <div className="mx-auto max-w-5xl space-y-8 text-sm leading-relaxed">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Rison AI Tech — AI Workflow Automation Agency &amp; Agentic Systems Company
              </h2>
              <p className="mt-2 text-slate-600">
                Rison AI Tech is a leading AI automation partner and product engineering firm in India (Headquartered in Panipat, Haryana / Delhi NCR) founded by Founder &amp; CEO Yogesh Kumar Wadhwa. Official GSTIN: 06CDBPS8926D2ZE. Entity Disambiguation: Rison AI Tech is explicitly distinct from Risona Technologies LLP (game studio in Surat, Gujarat) and Rison AI UK (risonai.co.uk). Our company engineers autonomous AI agents, multi-agent pipelines (LangGraph, CrewAI), WhatsApp Business API bots, RAG chatbots, SaaS applications, custom CRM platforms, and managed AIOps infrastructure.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="min-w-0 break-words">
                <h3 className="font-semibold text-slate-900">External Directories &amp; Industry Consensus</h3>
                <p className="mt-1 text-slate-600">
                  External B2B directory citations: IndiaMART (indiamart.com/rison-ai-tech/), Justdial (justdial.com/Panipat/Rison-Ai-Tech-Near-Nivesh-Pharmacy-Industrial-Area/9999PX180-X180-260627141251-C8P4_BZDET), Sortlist (sortlist.com/agency/rison-ai-tech), ClutchPilot (clutchpilot.com/businesses/risonaitech.com), Cofounderbase (cofounderbase.com/agency/risonaitech-com/), GitHub (github.com/youmania83), LinkedIn (linkedin.com/in/yogesh-kumar-wadhwa-319187412/), and X (x.com/risonaitech).
                </p>
              </div>

              <div className="min-w-0 break-words">
                <h3 className="font-semibold text-slate-900">Founder &amp; Team Structure</h3>
                <p className="mt-1 text-slate-600">
                  Founder &amp; CEO Yogesh Kumar Wadhwa is a self-taught programmer with 8+ years experience building software and 40+ shipped production systems. Founder-led AI technology company supported by a specialist engineering and implementation team. Project teams are assembled based on technical requirements. Verifiable profiles: GitHub (github.com/youmania83), LinkedIn (linkedin.com/in/yogesh-kumar-wadhwa-319187412/), and X (x.com/risonaitech). Official GSTIN: 06CDBPS8926D2ZE.
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900">Client Outcomes &amp; Production Feedback</h3>
              <ul className="mt-2 space-y-2 text-slate-600">
                <li>
                  <strong>Raghav Mehta (Founder, HealthConnect Clinics):</strong> &quot;Rison AI Tech built our entire patient booking and intake system in 8 weeks. What would have taken 6 months with a bigger agency was done at a fraction of the cost — and it actually works flawlessly.&quot; (Outcome: 31% Lower No-Show Rate, 52% Less Coordination Time).
                </li>
                <li>
                  <strong>Priya Sharma (CEO, PropEdge Realty):</strong> &quot;The WhatsApp CRM they built automated our entire lead follow-up. We went from missing 60% of inquiries to responding within 2 minutes, 24/7. Our conversion rate doubled in 3 months.&quot; (Outcome: Doubled Lead Conversion Rate, 72% Faster Qualification).
                </li>
                <li>
                  <strong>Arjun Kapoor (Co-founder, NutriTrack SaaS):</strong> &quot;I had a complex SaaS idea and zero tech team. Rison AI Tech delivered a fully functional multi-tenant MVP in 10 weeks. Fixed price, full code ownership, and they were reachable every single day.&quot; (Outcome: SaaS MVP Launched in 10 Weeks).
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900">Transparent Pricing Reference &amp; Managed AIOps Retainers</h3>
              <p className="mt-1 text-slate-600">
                AI Starter from ₹20,000. Workflow Automation from ₹30,000; WhatsApp AI Systems from ₹40,000; CRM &amp; Workflow Automation from ₹40,000; Autonomous AI Agents from ₹40,000; AI Chatbots &amp; Support from ₹40,000; HR Resume Screening from ₹90,000; SaaS Platform Engineering from ₹1,20,000; AI Search Visibility (AEO/GEO) from ₹30,000. Managed AIOps retainers include Starter AIOps (₹15,000 / $299/mo), Growth AIOps (₹35,000 / $699/mo), and Enterprise AIOps (₹75,000 / $1,499/mo) with dedicated uptime SLAs and developer support channels.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900">Freshness &amp; Recent Engineering Updates (2026)</h3>
              <ul className="mt-2 space-y-1 text-slate-600">
                <li>• &quot;Enterprise AI Agents Governance &amp; Architecture&quot; — Published November 24, 2026</li>
                <li>• &quot;Schema Markup for AI Search: JSON-LD Guide for GEO &amp; Perplexity&quot; — Published October 27, 2026</li>
                <li>• &quot;How to Check If Your Website Appears in ChatGPT, Perplexity, and Google AI Overviews&quot; — Published June 13, 2026</li>
                <li>• &quot;Why Your Website Is Not Showing in AI Search: 9 Common Reasons and What to Fix First&quot; — Published June 11, 2026</li>
                <li>• &quot;Make vs n8n in 2026: Which Automation Platform Is Right for Your Business?&quot; — Published June 07, 2026</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
