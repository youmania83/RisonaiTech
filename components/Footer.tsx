import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";

import { siteConfig } from "@/lib/constants";
import AnimatedLogo from "@/components/AnimatedLogo";

const footerLinks = [
  { href: "/services", label: "Services" },
  { href: "/services/aeo-geo-optimization", label: "AEO & GEO Services" },
  { href: "/products", label: "Products" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/tools/ai-search-audit", label: "AI Audit" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/cookies", label: "Cookies Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/data-protection", label: "DPDP & Data Rights" },
];
// First 8 entries render in the Navigation column; the rest in Legal.
const FOOTER_NAV_COUNT = 8;

export default function Footer() {
  return (
    <footer
      style={{
        background: "#FFFFFF",
        borderTop: "1px solid #E5E7EB",
      }}
    >

      <div className="container-site py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand + contact */}
          <div>
            <Link className="no-underline" href="/">
              <AnimatedLogo size={36} />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-600">
              {siteConfig.description}
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-start gap-2.5 text-sm text-slate-600">
                <MapPin className="mt-0.5 flex-shrink-0 text-slate-500" size={13} />
                <span>{siteConfig.address}</span>
              </div>
              <a
                className="flex items-center gap-2.5 text-sm text-slate-600 transition-colors hover:text-slate-900"
                href={`mailto:${siteConfig.email}`}
              >
                <Mail className="flex-shrink-0 text-slate-500" size={13} />
                {siteConfig.email}
              </a>
              <a
                className="flex items-center gap-2.5 text-sm text-slate-600 transition-colors hover:text-slate-900"
                href={`tel:${siteConfig.phone}`}
              >
                <Phone className="flex-shrink-0 text-slate-500" size={13} />
                {siteConfig.phone}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">
              Navigation
            </p>
            <ul className="space-y-2">
              {footerLinks.slice(0, FOOTER_NAV_COUNT).map((link) => (
                <li key={link.href}>
                  <Link
                    className="inline-block py-1 text-sm text-slate-600 transition-colors duration-150 hover:text-slate-950"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + socials */}
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">
              Legal
            </p>
            <ul className="space-y-2">
              {footerLinks.slice(FOOTER_NAV_COUNT).map((link) => (
                <li key={link.href}>
                  <Link
                    className="inline-block py-1 text-sm text-slate-600 transition-colors duration-150 hover:text-slate-950"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-8 mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">
              External Profiles &amp; Directories
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              <a
                href="https://www.indiamart.com/risonai-tech/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md px-2.5 py-1.5 text-slate-600 hover:text-slate-950 border border-slate-300 inline-block"
              >
                IndiaMART
              </a>
              <a
                href="https://www.justdial.com/Panipat/RisonAI-Tech/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md px-2.5 py-1.5 text-slate-600 hover:text-slate-950 border border-slate-300 inline-block"
              >
                Justdial
              </a>
              <a
                href="https://clutch.co/profile/risonai-tech"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md px-2.5 py-1.5 text-slate-600 hover:text-slate-950 border border-slate-300 inline-block"
              >
                Clutch
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md px-2.5 py-1.5 text-slate-600 hover:text-slate-950 border border-slate-300 inline-block"
              >
                LinkedIn
              </a>
              <a
                href={siteConfig.socials.founderLinkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md px-2.5 py-1.5 text-slate-600 hover:text-slate-950 border border-slate-300 inline-block"
              >
                Founder Profile
              </a>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md px-2 py-1 text-slate-500 hover:text-slate-900 border border-slate-200"
              >
                GitHub
              </a>
              <a
                href={siteConfig.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md px-2 py-1 text-slate-500 hover:text-slate-900 border border-slate-200"
              >
                Twitter / X
              </a>
              <a
                href={siteConfig.socials.crunchbase}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md px-2 py-1 text-slate-500 hover:text-slate-900 border border-slate-200"
              >
                Crunchbase
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-14 flex flex-col items-start gap-3 pt-7 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} RisonAI Tech. All rights reserved.
          </p>
          <div className="flex flex-col items-start gap-1 sm:items-end">
            <p className="text-xs text-slate-400">GSTIN: 06CDBPS8926D2ZE · Legal Entity: RisonAI Tech (Panipat, Haryana / Delhi NCR)</p>
            <p className="text-xs text-slate-400">{siteConfig.domain}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
