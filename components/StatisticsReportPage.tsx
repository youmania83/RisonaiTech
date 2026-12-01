import Link from "next/link";
import { ArrowRight, Calendar, BarChart3 } from "lucide-react";

export type StatItem = {
  text: string;
  source: string;
  year: number;
};

export type StatChart = {
  title: string;
  source: string;
  unit: string;
  bars: { label: string; value: number }[];
};

export type StatTable = {
  colA: string;
  colB: string;
  colC: string;
  rows: { a: string; b: string; c: string }[];
};

export type StatSection = {
  id: string;
  toc: string;
  title: string;
  intro: string;
  headline?: { text: string; source: string };
  stats: StatItem[];
  chart?: StatChart;
  table?: StatTable;
};

export type FaqItem = {
  q: string;
  a: string;
};

export type RelatedLink = {
  label: string;
  href: string;
};

export type StatisticsReportProps = {
  eyebrow: string;
  title: string;
  intro: string;
  lastUpdated: string;
  totalStatsCount: number;
  uniqueSourcesCount: number;
  sections: StatSection[];
  faqs: FaqItem[];
  sources: string[];
  relatedLinks: RelatedLink[];
};

/**
 * Shared layout component for research statistics roundup pages.
 * Renders source citations as plain text with zero outbound <a> tags
 * to preserve crawl budget and link equity on risonaitech.com.
 */
export default function StatisticsReportPage({
  eyebrow,
  title,
  intro,
  lastUpdated,
  totalStatsCount,
  uniqueSourcesCount,
  sections,
  faqs,
  sources,
  relatedLinks,
}: StatisticsReportProps) {
  return (
    <div className="bg-white text-slate-900">
      {/* Hero */}
      <section
        className="border-b border-slate-200 pt-28 pb-12 sm:pt-36 sm:pb-16"
        style={{
          background:
            "linear-gradient(135deg, rgba(79,70,229,0.05) 0%, #FFFFFF 100%)",
        }}
      >
        <div className="container-site">
          <div className="max-w-4xl">
            <span className="label-pill mb-5 inline-flex items-center gap-2 text-[#3730A3] border-indigo-200 bg-white">
              <BarChart3 size={13} />
              {eyebrow}
            </span>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl leading-[1.12]">
              {title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
              <span>
                By <strong className="text-slate-900">Yogesh Kumar Wadhwa</strong> · Founder &amp; CEO, Rison AI Tech
              </span>
              <span aria-hidden>·</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} className="text-slate-500" />
                Last updated: {lastUpdated}
              </span>
              <span aria-hidden>·</span>
              <span className="font-medium text-[#3730A3]">
                {totalStatsCount} verified stats · {uniqueSourcesCount} primary sources
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky TOC */}
      <div className="container-site py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,780px)] lg:gap-12">
          {/* Sticky Table of Contents */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <nav
              aria-label="Table of contents"
              className="rounded-2xl border border-slate-200 bg-[#F9F9F9] p-5"
            >
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-600">
                Contents
              </p>
              <ol className="space-y-2.5 text-sm">
                {sections.map((sec, idx) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="flex items-start gap-2.5 text-slate-700 hover:text-[#3730A3] transition-colors"
                    >
                      <span className="text-xs font-mono text-slate-500 mt-0.5">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{sec.toc}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#faq"
                    className="flex items-start gap-2.5 text-slate-700 hover:text-[#3730A3] transition-colors"
                  >
                    <span className="text-xs font-mono text-slate-500 mt-0.5">
                      {String(sections.length + 1).padStart(2, "0")}
                    </span>
                    <span>Frequently Asked Questions</span>
                  </a>
                </li>
                <li>
                  <a
                    href="#sources"
                    className="flex items-start gap-2.5 text-slate-700 hover:text-[#3730A3] transition-colors"
                  >
                    <span className="text-xs font-mono text-slate-500 mt-0.5">
                      {String(sections.length + 2).padStart(2, "0")}
                    </span>
                    <span>Primary Sources</span>
                  </a>
                </li>
              </ol>
            </nav>
          </aside>

          {/* Article Body */}
          <article className="min-w-0 space-y-12">
            <p className="speakable-answer text-lg leading-relaxed text-slate-800 font-normal">
              {intro}
            </p>

            {sections.map((sec) => {
              const maxBarVal = sec.chart
                ? Math.max(...sec.chart.bars.map((b) => b.value), 1)
                : 100;
              return (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-24 space-y-5"
                >
                  <h2 className="font-display text-2xl font-bold text-slate-950 pb-2.5 border-b-2 border-indigo-100 sm:text-3xl">
                    {sec.title}
                  </h2>
                  <p className="text-slate-600 leading-relaxed">{sec.intro}</p>

                  {sec.headline && (
                    <div className="rounded-r-2xl border-l-4 border-[#4F46E5] bg-indigo-50/70 p-5 sm:p-6">
                      <p className="text-base sm:text-lg font-semibold text-slate-900 leading-snug">
                        {sec.headline.text}
                      </p>
                      <p className="mt-2 text-xs font-medium text-slate-600">
                        — {sec.headline.source}
                      </p>
                    </div>
                  )}

                  <ol className="divide-y divide-slate-200 border-y border-slate-200">
                    {sec.stats.map((item, idx) => (
                      <li
                        key={`${sec.id}-${idx}`}
                        className="flex items-start gap-3.5 py-4"
                      >
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-700 font-mono">
                          {idx + 1}
                        </span>
                        <div className="text-slate-800 leading-relaxed">
                          <strong className="font-semibold text-slate-950">
                            {item.text}
                          </strong>{" "}
                          <span className="text-sm text-slate-600">
                            (Source: {item.source}, {item.year})
                          </span>
                        </div>
                      </li>
                    ))}
                  </ol>

                  {/* Responsive CSS Bar Chart */}
                  {sec.chart && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {sec.chart.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600">
                        {sec.chart.source}
                      </p>
                      <div className="mt-5 space-y-4">
                        {sec.chart.bars.map((bar) => {
                          const widthPct = Math.max(
                            4,
                            Math.round((bar.value / maxBarVal) * 100)
                          );
                          return (
                            <div key={bar.label} className="space-y-1.5">
                              <div className="flex items-center justify-between text-xs sm:text-sm">
                                <span className="font-medium text-slate-800">
                                  {bar.label}
                                </span>
                                <span className="font-bold font-mono text-[#3730A3]">
                                  {bar.value}
                                  {sec.chart?.unit}
                                </span>
                              </div>
                              <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-[#4F46E5]"
                                  style={{ width: `${widthPct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Data Comparison Table */}
                  {sec.table && (
                    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                      <table className="w-full text-left text-sm border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
                            <th className="px-4 py-3.5">{sec.table.colA}</th>
                            <th className="px-4 py-3.5">{sec.table.colB}</th>
                            <th className="px-4 py-3.5">{sec.table.colC}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {sec.table.rows.map((r) => (
                            <tr key={r.a}>
                              <td className="px-4 py-3.5 text-slate-800">
                                {r.a}
                              </td>
                              <td className="px-4 py-3.5 font-bold font-mono text-[#3730A3]">
                                {r.b}
                              </td>
                              <td className="px-4 py-3.5 text-slate-600">
                                {r.c}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              );
            })}

            {/* FAQ */}
            <section id="faq" className="scroll-mt-24 space-y-4">
              <h2 className="font-display text-2xl font-bold text-slate-950 pb-2.5 border-b-2 border-indigo-100 sm:text-3xl">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {faqs.map((faq) => (
                  <details key={faq.q} className="group py-4">
                    <summary className="cursor-pointer font-semibold text-slate-950 text-base sm:text-lg list-none flex items-center justify-between gap-4">
                      <span>{faq.q}</span>
                      <span className="text-[#4F46E5] font-bold text-xl group-open:hidden">
                        +
                      </span>
                      <span className="text-[#4F46E5] font-bold text-xl hidden group-open:inline">
                        −
                      </span>
                    </summary>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            {/* Primary Sources (Plain Text — Zero Outbound Links) */}
            <section id="sources" className="scroll-mt-24 space-y-4">
              <h2 className="font-display text-2xl font-bold text-slate-950 pb-2.5 border-b-2 border-indigo-100 sm:text-3xl">
                Primary Sources
              </h2>
              <p className="text-slate-600 text-sm">
                Every statistic on this page was verified directly against the
                following primary analyst firms, research institutes, and
                industry benchmark reports:
              </p>
              <ol className="grid gap-2 sm:grid-cols-2 list-decimal pl-5 text-sm text-slate-700">
                {sources.map((src) => (
                  <li key={src}>{src}</li>
                ))}
              </ol>
            </section>

            {/* Author Card + Same-Domain Internal Links */}
            <aside className="rounded-2xl border border-slate-200 bg-[#F9F9F9] p-6 sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-600">
                About the author
              </p>
              <p className="mt-2 font-display text-xl font-bold text-slate-950">
                Yogesh Kumar Wadhwa
              </p>
              <p className="text-sm font-medium text-[#3730A3]">
                Founder &amp; CEO, Rison AI Tech
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Yogesh Kumar Wadhwa leads Rison AI Tech, engineering production
                agentic AI workflows, WhatsApp Business API automation, voice AI
                callers, AI resume screening, and multi-tenant SaaS platforms
                with full code ownership.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-primary text-xs sm:text-sm">
                  Book Strategy Session
                  <ArrowRight size={14} />
                </Link>
                {relatedLinks.map((rl) => (
                  <Link
                    key={rl.href}
                    href={rl.href}
                    className="btn-outline text-xs sm:text-sm"
                  >
                    {rl.label}
                  </Link>
                ))}
              </div>
            </aside>
          </article>
        </div>
      </div>
    </div>
  );
}
