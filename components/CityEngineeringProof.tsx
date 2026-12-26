import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, ShieldCheck } from "lucide-react";

type CityEngineeringProofProps = {
  city: string;
  regionLabel: string;
};

const productionSystems = [
  {
    name: "DocBooking — Clinical Intake & Appointment SaaS",
    href: "/case-studies#docbooking",
    summary:
      "Multi-clinic scheduling and automated WhatsApp patient triage engineered in-house by Rison AI Tech. Deployed across active clinical practices with automated confirmation loops and calendar sync.",
    stack: ["Next.js", "PostgreSQL", "WhatsApp Business API", "Automated Triage"],
  },
  {
    name: "Expreality — Real Estate Lead & Location Intelligence",
    href: "/case-studies#expreality",
    summary:
      "Property discovery and automated buyer qualification platform integrating instant CRM routing, structured budget scoring, and automated follow-ups for brokerage teams.",
    stack: ["TypeScript", "RAG Search", "CRM Webhooks", "Lead Qualification"],
  },
];

const deliveryStandards = [
  {
    title: "Direct Engineering Team (No Outsourcing Layers)",
    desc: "Projects are architected and shipped directly by Founder & CEO Yogesh Kumar Wadhwa and our specialist engineering team from Panipat / Delhi NCR.",
  },
  {
    title: "100% Source Code & Cloud Ownership",
    desc: "All repositories, vector stores, n8n workflows, and API keys are deployed inside your cloud with full IP transfer at close—zero proprietary lock-in.",
  },
  {
    title: "Verifiable Sprints & Clear Acceptance Criteria",
    desc: "Fixed-scope architecture proposals delivered within 48 hours, with live staging reviews every two weeks and post-launch monitoring.",
  },
];

export default function CityEngineeringProof({ city, regionLabel }: CityEngineeringProofProps) {
  return (
    <>
      {/* Production Systems & Verified Delivery Track */}
      <section className="py-20 bg-white text-slate-900">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Production Track Record
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Production Systems Engineered by Rison AI Tech
            </h2>
            <p className="mt-4 text-slate-600">
              Delivered remotely to teams across {city} and {regionLabel} using the same production stack powering our in-house software platforms.
            </p>
          </div>

          <div className="mx-auto max-w-5xl grid gap-6 md:grid-cols-2">
            {productionSystems.map((sys) => (
              <div
                key={sys.name}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 mb-3">
                    <Code2 size={15} />
                    <span>Verified Production System</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{sys.name}</h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{sys.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {sys.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href={sys.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                >
                  Inspect system architecture <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Remote Engineering Governance & Ownership */}
      <section className="py-20 bg-slate-50 text-slate-900 border-y border-slate-200">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center mb-14">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-indigo-600">
              <ShieldCheck size={14} /> Engineering Governance
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              How We Partner With Teams in {city}
            </h2>
            <p className="mt-4 text-slate-600">
              Transparent remote delivery from our registered Indian engineering headquarters (GSTIN: 06CDBPS8926D2ZE), built for procurement clarity and time-zone overlap.
            </p>
          </div>
          <div className="mx-auto max-w-5xl grid gap-6 md:grid-cols-3">
            {deliveryStandards.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <CheckCircle2 className="text-indigo-600 mb-3" size={20} />
                <h3 className="font-bold text-slate-900 text-base">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center flex flex-wrap justify-center gap-4">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              Read Technical Case Studies <ArrowRight size={15} />
            </Link>
            <Link
              href="/tools/ai-search-audit"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Run Free AI Search Audit <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
