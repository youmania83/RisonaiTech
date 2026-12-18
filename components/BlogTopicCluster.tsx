import Link from "next/link";
import { ArrowRight } from "lucide-react";

type GuideMeta = {
  slug: string;
  title: string;
  category: string;
  cluster: "agents" | "workflows" | "messaging" | "voice" | "hr" | "geo-saas";
};

const ALL_GUIDES: GuideMeta[] = [
  // Agentic Systems
  {
    slug: "/blog/ai-agents-for-business-automation",
    title: "AI Agents for Business Automation (2026)",
    category: "Agentic AI",
    cluster: "agents",
  },
  {
    slug: "/blog/enterprise-ai-agents-governance-architecture",
    title: "Enterprise AI Agent Governance & Guardrails",
    category: "Agentic AI",
    cluster: "agents",
  },
  {
    slug: "/blog/multi-agent-orchestration-patterns-enterprise",
    title: "Multi-Agent Orchestration Patterns",
    category: "Agentic AI",
    cluster: "agents",
  },
  {
    slug: "/blog/multi-agent-systems-in-production-guide",
    title: "Multi-Agent Systems in Production",
    category: "Agentic AI",
    cluster: "agents",
  },
  {
    slug: "/blog/computer-use-ai-agents-enterprise-gui-automation",
    title: "Computer-Use AI Agents for Legacy GUIs",
    category: "Agentic AI",
    cluster: "agents",
  },
  {
    slug: "/blog/private-enterprise-ai-agents-data-sovereignty",
    title: "Private VPC AI Agents & Data Sovereignty",
    category: "Agentic AI",
    cluster: "agents",
  },

  // Workflows & ROI
  {
    slug: "/blog/ai-automation-tools",
    title: "Top AI Automation Tools Benchmarked",
    category: "Workflows",
    cluster: "workflows",
  },
  {
    slug: "/blog/make-vs-n8n-ai-automation",
    title: "Make.com vs n8n for AI Automation",
    category: "Workflows",
    cluster: "workflows",
  },
  {
    slug: "/blog/self-healing-ai-workflows-architecture",
    title: "Self-Healing AI Workflows Architecture",
    category: "Workflows",
    cluster: "workflows",
  },
  {
    slug: "/blog/enterprise-ai-automation-roi-cfo-framework",
    title: "Enterprise AI Automation ROI & TCO Model",
    category: "Workflows",
    cluster: "workflows",
  },
  {
    slug: "/blog/ai-automation-for-indian-smes",
    title: "AI Automation for Indian SMEs",
    category: "Workflows",
    cluster: "workflows",
  },
  {
    slug: "/blog/ai-automation-for-small-businesses",
    title: "AI Automation for Small Business (5 Workflows)",
    category: "Workflows",
    cluster: "workflows",
  },
  {
    slug: "/blog/how-to-use-ai-for-automation",
    title: "How to Use AI for Business Automation",
    category: "Workflows",
    cluster: "workflows",
  },
  {
    slug: "/blog/what-is-ai-automation",
    title: "What Is AI Automation? Complete Guide",
    category: "Workflows",
    cluster: "workflows",
  },
  {
    slug: "/blog/ai-vs-automation",
    title: "AI vs Automation: Key Differences",
    category: "Workflows",
    cluster: "workflows",
  },
  {
    slug: "/blog/ai-and-automation",
    title: "How AI and Automation Work Together",
    category: "Workflows",
    cluster: "workflows",
  },
  {
    slug: "/blog/ai-employee-never-sleeps",
    title: "How AI Cuts Manual Operating Costs",
    category: "Workflows",
    cluster: "workflows",
  },

  // Messaging, WhatsApp & Real Estate
  {
    slug: "/blog/enterprise-whatsapp-ai-customer-experience",
    title: "Enterprise WhatsApp AI Flows & Commerce",
    category: "WhatsApp AI",
    cluster: "messaging",
  },
  {
    slug: "/blog/whatsapp-chatbot-for-business-india",
    title: "WhatsApp Chatbot for Business India",
    category: "WhatsApp AI",
    cluster: "messaging",
  },
  {
    slug: "/blog/whatsapp-ai-lead-nurturing-workflows",
    title: "WhatsApp AI Lead Nurturing Drips",
    category: "WhatsApp AI",
    cluster: "messaging",
  },
  {
    slug: "/blog/ai-lead-generation-systems",
    title: "AI Lead Generation Systems",
    category: "WhatsApp AI",
    cluster: "messaging",
  },
  {
    slug: "/blog/ai-automation-real-estate-india",
    title: "Real Estate AI Automation India",
    category: "WhatsApp AI",
    cluster: "messaging",
  },

  // Voice AI
  {
    slug: "/blog/full-duplex-voice-ai-telephony-architecture",
    title: "Full-Duplex Voice AI Telephony (<500ms)",
    category: "Voice AI",
    cluster: "voice",
  },
  {
    slug: "/blog/ai-voice-agents-vs-traditional-ivr",
    title: "Voice AI Agents vs Traditional IVR",
    category: "Voice AI",
    cluster: "voice",
  },

  // HR & Healthcare Compliance
  {
    slug: "/blog/ai-resume-screening-india",
    title: "AI Resume Screening India (HR Workflows)",
    category: "HR & Compliance",
    cluster: "hr",
  },
  {
    slug: "/blog/autonomous-ai-recruitment-pipelines-compliance",
    title: "Autonomous AI Recruitment & DPDP Compliance",
    category: "HR & Compliance",
    cluster: "hr",
  },
  {
    slug: "/blog/healthcare-ai-automation-emr-compliance",
    title: "Healthcare AI & ABDM/HIPAA EMR Workflows",
    category: "HR & Compliance",
    cluster: "hr",
  },

  // GEO, AI Search & SaaS
  {
    slug: "/blog/free-ai-seo-audit-checklist",
    title: "Free AI SEO & GEO Audit Checklist",
    category: "AI Search",
    cluster: "geo-saas",
  },
  {
    slug: "/blog/how-to-check-if-your-website-appears-in-chatgpt",
    title: "Check If Your Website Appears in ChatGPT",
    category: "AI Search",
    cluster: "geo-saas",
  },
  {
    slug: "/blog/why-your-website-is-not-showing-in-ai-search",
    title: "Why Websites Miss AI Search Answers",
    category: "AI Search",
    cluster: "geo-saas",
  },
  {
    slug: "/blog/schema-markup-for-ai-search-geo",
    title: "Schema Markup for AI Search (JSON-LD)",
    category: "AI Search",
    cluster: "geo-saas",
  },
  {
    slug: "/blog/saas-development-cost-india",
    title: "SaaS Development Cost in India (2026)",
    category: "SaaS Engineering",
    cluster: "geo-saas",
  },
];

const CLUSTER_SERVICES: Record<
  GuideMeta["cluster"],
  { href: string; label: string }[]
> = {
  agents: [
    { href: "/services/ai-agent", label: "Autonomous AI Agent Development" },
    { href: "/research/enterprise-ai-agents-cx-statistics-2026", label: "2026 Enterprise AI CX Stats" },
  ],
  workflows: [
    { href: "/services/ai-automation", label: "AI Workflow Automation Services" },
    { href: "/services/ai-consulting", label: "AI Strategy & Readiness Consulting" },
  ],
  messaging: [
    { href: "/services/whatsapp-automation", label: "WhatsApp Business API Automation" },
    { href: "/services/crm-development", label: "Custom CRM & Lead Routing" },
  ],
  voice: [
    { href: "/services/voice-ai", label: "Voice AI Calling Agents" },
    { href: "/research/enterprise-ai-agents-cx-statistics-2026", label: "2026 Enterprise AI CX Stats" },
  ],
  hr: [
    { href: "/services/resume-screening", label: "AI Resume Screening Services" },
    { href: "/research/ai-recruitment-hiring-statistics-2026", label: "2026 AI Recruitment Stats" },
  ],
  "geo-saas": [
    { href: "/services/aeo-geo-optimization", label: "AEO & GEO Visibility Services" },
    { href: "/tools/ai-search-audit", label: "Free AI Search Visibility Tool" },
  ],
};

export default function BlogTopicCluster({ currentSlug }: { currentSlug: string }) {
  const idx = ALL_GUIDES.findIndex((g) => g.slug === currentSlug);
  const current = idx >= 0 ? ALL_GUIDES[idx] : ALL_GUIDES[0];

  const sameCluster = ALL_GUIDES.filter(
    (g) => g.cluster === current.cluster && g.slug !== currentSlug
  );
  // Rotate starting offset per article index so every peer in large clusters receives balanced cross-links
  const rotatedPeers: GuideMeta[] = [];
  if (sameCluster.length > 0) {
    const start = Math.max(0, idx) % sameCluster.length;
    for (let k = 0; k < Math.min(3, sameCluster.length); k++) {
      rotatedPeers.push(sameCluster[(start + k) % sameCluster.length]);
    }
  }
  // Fill up to 3 peers from adjacent guides if a small cluster has < 3 peers
  if (rotatedPeers.length < 3) {
    for (const g of ALL_GUIDES) {
      if (g.slug !== currentSlug && !rotatedPeers.some((p) => p.slug === g.slug)) {
        rotatedPeers.push(g);
        if (rotatedPeers.length === 3) break;
      }
    }
  }

  const services = CLUSTER_SERVICES[current.cluster];

  return (
    <section
      className="py-14 border-t border-white/10"
      style={{ backgroundColor: "#05070F" }}
    >
      <div className="container-site">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-5">
            Related Engineering Guides &amp; Solutions
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {rotatedPeers.map((guide) => (
              <Link
                key={guide.slug}
                href={guide.slug}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-5 hover:border-indigo-400/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                    {guide.category}
                  </span>
                  <p className="mt-2 text-sm font-semibold text-white leading-snug">
                    {guide.title}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-indigo-300">
                  Read guide <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {services.map((srv) => (
              <Link
                key={srv.href}
                href={srv.href}
                className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 hover:text-white hover:border-white/30 transition-colors"
              >
                {srv.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
