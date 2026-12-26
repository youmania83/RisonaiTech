import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import Script from "next/script";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import StickyWhatsApp from "@/components/StickyWhatsApp";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import CookieConsent from "@/components/CookieConsent";
import { verifiedFounderSameAs, verifiedOrganizationSameAs } from "@/lib/constants";

import "./globals.css";

const BASE_URL = "https://risonaitech.com";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin"],
  variable: "--font-be",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Rison AI Tech | AI Automation Agency & Agentic AI Systems India",
    template: "%s | Rison AI Tech",
  },
  description:
    "Rison AI Tech is India's AI automation agency delivering agentic AI systems, custom AI workflows, WhatsApp bots, voice AI, and SaaS platforms. Delhi NCR.",
  authors: [{ name: "Yogesh Kumar Wadhwa", url: `${BASE_URL}/about` }],
  creator: "Rison AI Tech",
  publisher: "Rison AI Tech",
  openGraph: {
    title: "Rison AI Tech | AI Automation Agency & Agentic AI Systems India",
    description:
      "India's AI workflow automation agency for custom AI automation services, AI integration services for business, agentic AI systems, and AI chatbot and voice agent development.",
    url: BASE_URL,
    siteName: "Rison AI Tech",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Rison AI Tech — India's AI Automation Agency & Agentic AI Systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rison AI Tech | AI Automation Agency & Agentic AI Systems India",
    description:
      "AI workflow automation agency India — custom AI automation services, AI integration services for business, and chatbot plus voice agent development.",
    site: "@risonaitech",
    creator: "@risonaitech",
  },
  alternates: {
    canonical: BASE_URL,
    languages: {
      "en": BASE_URL,
      "en-IN": BASE_URL,
      "x-default": BASE_URL,
    },
  },
  icons: {
    icon: [
      { url: "/brand/risonaitech-icon.svg", type: "image/svg+xml" },
      { url: "/brand/risonaitech-favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/risonaitech-icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/risonaitech-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/brand/risonaitech-icon-192.png", sizes: "192x192", type: "image/png" }],
    shortcut: ["/brand/risonaitech-favicon-32.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your Google Search Console verification token here
    // google: "YOUR_VERIFICATION_TOKEN",
    // bing: "YOUR_BING_VERIFICATION_TOKEN",
  },
  // ── International & Social Visibility ────────────────────────────────────
  other: {
    // OG locale alternates — tells social platforms this content suits global English audiences
    "og:locale:alternate": ["en_US", "en_GB", "en_AE", "en_SG", "en_AU"],
    // Mobile branding
    "theme-color": "#090C18",
    "msapplication-TileColor": "#090C18",
    "msapplication-navbutton-color": "#090C18",
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "Rison AI Tech",
    // LinkedIn / Pinterest
    "linkedin:owner": "risonaitech",
    // GEO meta (international audience signal)
    "geo.region": "IN-HR",
    "geo.placename": "Panipat, Haryana, India",
    "geo.position": "29.3909;76.9635",
    ICBM: "29.3909, 76.9635",
    // Language & content signals for global crawlers
    "content-language": "en-IN, en",
    "og:availability": "instock",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  name: "Rison AI Tech",
  url: BASE_URL,
  description:
    "Rison AI Tech is India's AI workflow automation agency building agentic AI systems, custom AI automation services, AI integration services for business, and operational infrastructure to scale business efficiency.",
  potentialAction: [
    {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE_URL}/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    {
      "@type": "ContactAction",
      name: "Book a free AI strategy session",
      target: `${BASE_URL}/contact`,
    },
  ],
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  name: "Rison AI Tech",
  legalName: "Rison AI Tech",
  alternateName: ["RisonAI Tech", "RisonAiTech", "Risonai Tech", "RisonAI"],
  founder: {
    "@type": "Person",
    "@id": `${BASE_URL}/#founder`,
    name: "Yogesh Kumar Wadhwa",
    jobTitle: "Founder & CEO",
  },
  priceRange: "₹20,000 – ₹8,00,000",
  taxID: "06CDBPS8926D2ZE",
  vatID: "06CDBPS8926D2ZE",
  iso6523Code: "0199:06CDBPS8926D2ZE",
  disambiguatingDescription:
    "Rison AI Tech is an Indian AI workflow automation agency and agentic AI systems engineering firm founded by Yogesh Kumar Wadhwa, operating out of Panipat, Haryana / Delhi NCR (GSTIN: 06CDBPS8926D2ZE). Not affiliated with Risona Technologies LLP (game/VR studio in Surat, Gujarat) or Rison AI (risonai.co.uk, United Kingdom).",
  url: BASE_URL,
  logo: {
    "@type": "ImageObject",
    "@id": `${BASE_URL}/#logo`,
    url: `${BASE_URL}/brand/risonaitech-logo-dark@2x.png`,
    contentUrl: `${BASE_URL}/brand/risonaitech-logo-dark@2x.png`,
    width: 960,
    height: 240,
    caption: "Rison AI Tech",
  },
  image: { "@id": `${BASE_URL}/#logo` },
  description:
    "Rison AI Tech is India's AI automation agency specialising in agentic AI systems, custom AI automation services, AI integration services for business, CRM infrastructure, and AI chatbot and voice agent development for enterprise efficiency.",
  telephone: "+919050486448",
  email: "hello@risonaitech.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "196, Ground Floor, New RK Puram",
    addressLocality: "Panipat",
    addressRegion: "Haryana",
    postalCode: "132103",
    addressCountry: "IN",
  },
  sameAs: verifiedOrganizationSameAs,
  foundingDate: "2023",
  numberOfEmployees: { "@type": "QuantitativeValue", value: 10 },
  slogan: "AI systems that work while you sleep.",
  knowsAbout: [
    {
      "@type": "Thing",
      name: "AI automation",
      sameAs: "https://en.wikipedia.org/wiki/Automation"
    },
    {
      "@type": "Thing",
      name: "n8n workflow automation",
      sameAs: "https://www.wikidata.org/wiki/Q105741639"
    },
    {
      "@type": "Thing",
      name: "LangChain development",
      sameAs: "https://www.wikidata.org/wiki/Q117812543"
    },
    {
      "@type": "Thing",
      name: "Generative AI implementation",
      sameAs: "https://en.wikipedia.org/wiki/Generative_artificial_intelligence"
    },
    {
      "@type": "Thing",
      name: "Retrieval-Augmented Generation",
      sameAs: "https://en.wikipedia.org/wiki/Retrieval-augmented_generation"
    },
    {
      "@type": "Thing",
      name: "Large Language Models",
      sameAs: "https://en.wikipedia.org/wiki/Large_language_model"
    },
    "Agentic AI systems",
    "Autonomous AI agents",
    "LangGraph development",
    "Multi-agent AI systems",
    "RAG chatbot development",
    "WhatsApp Business API automation",
    "Voice AI agents",
    "Skills Graph",
    "Contextual evaluation",
    "SaaS platform development",
    "Custom CRM development",
    "AI customer support agents",
    "Business process automation",
    "AI-powered resume screening",
    "AI for Indian SMBs and MSMEs",
    "AI workflow orchestration",
    "MCP server development",
    "OpenAI Agents SDK",
    "CrewAI development",
    "AI SDR agent",
    "LLM integration"
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+919050486448",
      contactType: "sales",
      areaServed: ["IN", "US", "GB", "AE", "SG", "AU"],
      availableLanguage: ["English", "Hindi"],
      contactOption: "TollFree",
      email: "hello@risonaitech.com",
    },
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "hello@risonaitech.com",
      availableLanguage: ["English", "Hindi"],
    },
  ],
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "Singapore" },
    { "@type": "Country", name: "Australia" },
  ],
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": "https://risonaitech.com/#business",
  name: "Rison AI Tech",
  legalName: "Rison AI Tech",
  alternateName: ["RisonAI Tech", "RisonAiTech", "Risonai Tech", "RisonAI"],
  founder: {
    "@type": "Person",
    "@id": `${BASE_URL}/#founder`,
    name: "Yogesh Kumar Wadhwa",
    jobTitle: "Founder & CEO",
  },
  priceRange: "₹20,000 – ₹8,00,000",
  taxID: "06CDBPS8926D2ZE",
  vatID: "06CDBPS8926D2ZE",
  iso6523Code: "0199:06CDBPS8926D2ZE",
  disambiguatingDescription:
    "Rison AI Tech is an Indian AI workflow automation agency and agentic AI systems engineering firm founded by Yogesh Kumar Wadhwa, operating out of Panipat, Haryana / Delhi NCR (GSTIN: 06CDBPS8926D2ZE). Not affiliated with Risona Technologies LLP (game/VR studio in Surat, Gujarat) or Rison AI (risonai.co.uk, United Kingdom).",
  description:
    "Rison AI Tech is India's AI automation agency specialising in agentic AI systems, custom AI automation services, AI integration services for business, SaaS engineering, CRM infrastructure, and AI chatbot and voice agent development.",
  url: "https://risonaitech.com",
  telephone: "+919050486448",
  email: "hello@risonaitech.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "196, Ground Floor, New RK Puram",
    addressLocality: "Panipat",
    addressRegion: "Haryana",
    postalCode: "132103",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 29.3909,
    longitude: 76.9635,
  },
  areaServed: [
    { "@type": "City", name: "Delhi" },
    { "@type": "City", name: "Gurgaon" },
    { "@type": "City", name: "Noida" },
    { "@type": "City", name: "Panipat" },
    { "@type": "Country", name: "India" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "19:00",
  },
  sameAs: verifiedOrganizationSameAs,
  currenciesAccepted: "INR, USD, GBP, AED, SGD",
  paymentAccepted: "Bank Transfer, UPI, Razorpay, Stripe, Wire Transfer",
  slogan: "AI systems that work while you sleep.",
  openingHours: "Mo-Fr 09:00-19:00",
  knowsAbout: [
    "AI automation",
    "Agentic AI systems",
    "n8n workflow automation",
    "RAG chatbot development",
    "AI chatbot and voice agent development",
    "WhatsApp Business API",
    "SaaS platform development",
    "Custom CRM development",
    "AI agents for Indian businesses",
    "AI-powered resume screening",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+919050486448",
    contactType: "sales",
    email: "hello@risonaitech.com",
    availableLanguage: ["English", "Hindi"],
  },
};

const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://risonaitech.com/services/ai-automation#service",
      name: "AI Automation Systems",
      serviceType: "AI Automation",
      description:
        "End-to-end AI automation systems that eliminate manual operations — LLM-powered intake agents, WhatsApp automation, CRM syncs, AI-powered resume screening, and agentic workflows.",
      provider: { "@id": "https://risonaitech.com/#business" },
      areaServed: "India",
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        priceRange: "₹30,000 – ₹6,00,000",
      },
      url: "https://risonaitech.com/services/ai-automation",
    },
    {
      "@type": "Service",
      "@id": "https://risonaitech.com/services/ai-agent#service",
      name: "AI Agent Development",
      serviceType: "AI Agent Development",
      description:
        "Production-ready autonomous AI agents — multi-step reasoning pipelines, tool-calling agents, Skills Graph memory, contextual evaluation loops, RAG knowledge agents, and multi-agent systems.",
      provider: { "@id": "https://risonaitech.com/#business" },
      areaServed: "India",
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        priceRange: "₹40,000 – ₹5,00,000",
      },
      url: "https://risonaitech.com/services/ai-agent",
    },
    {
      "@type": "Service",
      "@id": "https://risonaitech.com/services/crm-development#service",
      name: "CRM Development & Integration",
      serviceType: "CRM Development",
      description:
        "Custom CRM platforms and AI-enhanced CRM integrations for healthcare, real estate, and service businesses.",
      provider: { "@id": "https://risonaitech.com/#business" },
      areaServed: "India",
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        priceRange: "₹40,000 – ₹7,00,000",
      },
      url: "https://risonaitech.com/services/crm-development",
    },
    {
      "@type": "Service",
      "@id": "https://risonaitech.com/services/chatbot-development#service",
      name: "AI Customer Support Agents",
      serviceType: "AI Chatbot Development",
      description:
        "Context-aware AI chatbots and voice agents for websites and WhatsApp — trained on business data via RAG for lead qualification and automated customer support triage.",
      provider: { "@id": "https://risonaitech.com/#business" },
      areaServed: "India",
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        priceRange: "₹20,000 – ₹3,50,000",
      },
      url: "https://risonaitech.com/services/chatbot-development",
    },
    {
      "@type": "Service",
      "@id": "https://risonaitech.com/services/resume-screening#service",
      name: "AI-Powered Resume Screening",
      serviceType: "AI Resume Screening Automation",
      description:
        "AI-powered resume screening systems with Skills Graph matching, contextual evaluation, ATS integration, and recruiter-in-the-loop controls that save 70-80% of first-pass screening time.",
      provider: { "@id": "https://risonaitech.com/#business" },
      areaServed: "India",
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        priceRange: "₹90,000 – ₹2,50,000",
      },
      url: "https://risonaitech.com/services/resume-screening",
    },
    {
      "@type": "Service",
      "@id": "https://risonaitech.com/services#managed-ai",
      name: "Managed AI Services & AIOps Retainers",
      serviceType: "AIOps & Retainer Automation Support",
      description:
        "Continuous 24/7 telemetry monitoring, prompt drift tuning, RAG vector database updates, and workflow scenario maintenance under strict SLAs.",
      provider: { "@id": "https://risonaitech.com/#business" },
      areaServed: "India",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: "15000",
        highPrice: "75000",
        priceRange: "₹15,000 – ₹75,000 / month",
        offers: [
          {
            "@type": "Offer",
            name: "Starter AIOps Retainer",
            price: "15000",
            priceCurrency: "INR",
            description: "Telemetry error logging, monthly prompt drift tuning, and basic n8n workflow maintenance.",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Growth AIOps Retainer",
            price: "35000",
            priceCurrency: "INR",
            description: "Weekly RAG vector re-indexing, multi-agent regression testing, and prioritized webhook bug fixes.",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Enterprise AIOps Retainer",
            price: "75000",
            priceCurrency: "INR",
            description: "Dedicated Slack channel, 99.9% uptime SLA, security compliance audits, and custom model fine-tuning.",
            availability: "https://schema.org/InStock",
          },
        ],
      },
      url: "https://risonaitech.com/services",
    },
  ],
};



const founderSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${BASE_URL}/#founder`,
  name: "Yogesh Kumar Wadhwa",
  givenName: "Yogesh",
  familyName: "Wadhwa",
  jobTitle: "Founder & CEO",
  disambiguatingDescription:
    "Yogesh Kumar Wadhwa is an Indian software engineer, self-taught programmer, and founder of Rison AI Tech and DocBooking, based in Delhi NCR / Panipat (Haryana), India.",
  identifier: "https://github.com/youmania83",
  worksFor: { "@id": `${BASE_URL}/#organization` },
  url: `${BASE_URL}/about`,
  knowsAbout: [
    "AI automation",
    "Agentic AI systems",
    "Autonomous AI agents",
    "n8n workflow automation",
    "LangGraph development",
    "LangChain development",
    "Voice AI agents",
    "Skills Graph",
    "Contextual evaluation",
    "WhatsApp Business API",
    "RAG architecture",
    "SaaS development",
    "Web development",
    "Indian SMB market",
    "Healthcare technology",
    "CRM systems",
    "AI-powered resume screening",
    "Self-taught programmer",
  ],
  description:
    "Yogesh Kumar Wadhwa is the founder of Rison AI Tech and DocBooking. A self-taught programmer who built AI-powered software products for Indian businesses, bringing an operator's lens to every automation project.",
  sameAs: verifiedFounderSameAs,
};

const aiAuditToolSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": `${BASE_URL}/tools/ai-search-audit#tool`,
  name: "AI Search Ranking Audit",
  alternateName: "RisonAI Visibility Score",
  url: `${BASE_URL}/tools/ai-search-audit`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any (Web)",
  isAccessibleForFree: true,
  inLanguage: "en-IN",
  description:
    "Free AI search ranking audit by Rison AI Tech. Enter a website URL or business name and instantly see how visible the brand is to ChatGPT, Perplexity, Claude, Gemini and Google AI Overviews.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
  },
  provider: { "@id": `${BASE_URL}/#organization` },
  featureList: [
    "AI visibility score (0–100)",
    "Letter grade (A–F)",
    "Per-factor breakdown with weights",
    "Strengths and gaps detection",
    "Prioritised optimisation recommendations",
    "AI crawler readiness check",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className={beVietnam.variable} lang="en" suppressHydrationWarning>
      <head>
        <link rel="mcp-actions" href="/mcp-actions.json" />
        {/* next/font/google self-hosts the typeface files at /_next/static —
            no third-party preconnects required. Removing them eliminates two
            entries from the network dependency tree. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                websiteSchema,
                organizationSchema,
                localBusinessSchema,
                founderSchema,
                ...servicesSchema["@graph"],
                aiAuditToolSchema,
                {
                  "@type": "WebPage",
                  "@id": "https://risonaitech.com/#webpage",
                  "url": "https://risonaitech.com",
                  "name": "Rison AI Tech",
                  "speakable": {
                    "@type": "SpeakableSpecification",
                    "cssSelector": ["h1", "p.speakable-summary"]
                  }
                }
              ],
            }),
          }}
        />
        {/* Google Consent Mode v2 Default State (DPDP & Global Privacy Compliant) */}
        <Script id="google-consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('consent', 'default', {
              'ad_storage': 'denied',
              'ad_user_data': 'denied',
              'ad_personalization': 'denied',
              'analytics_storage': 'denied',
              'wait_for_update': 500
            });
          `}
        </Script>
        {/* Google Tag (gtag.js) loaded afterInteractive so Google Ads / Tag Assistant detects it reliably */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID || "AW-18229362372"}`}
          strategy="afterInteractive"
        />
        <Script id="google-ads-init" strategy="afterInteractive">
          {`
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID || "AW-18229362372"}', {
              'conversion_linker': true
            });
          `}
        </Script>
        <Script id="google-ads-contact-conversion" strategy="afterInteractive">
          {`
            function gtag_report_conversion(url) {
              var callback = function () {
                if (typeof(url) != 'undefined') {
                  window.location = url;
                }
              };
              if (typeof gtag === 'function') {
                gtag('event', 'conversion', {
                  'send_to': 'AW-18229362372/cBh_CKr75tEdEMT9t_RD',
                  'event_callback': callback
                });
              } else if (typeof(url) != 'undefined') {
                window.location = url;
              }
              return false;
            }
            window.gtag_report_conversion = gtag_report_conversion;
          `}
        </Script>
      </head>
      <body suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Chatbot />
        <StickyWhatsApp />
        <AnalyticsTracker />
        <CookieConsent />
      </body>
    </html>
  );
}
