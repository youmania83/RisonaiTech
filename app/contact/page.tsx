import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: { absolute: "Contact Rison AI Tech | Book a Free AI Strategy Session" },
  description:
    "Speak directly with our engineering team. Get an architectural audit and a fixed-price AI automation proposal within 48 hours. Delhi NCR & Panipat.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Rison AI Tech | Book a Free AI Strategy Session",
    description:
      "Speak directly with our engineering team. Get an architectural audit and a fixed-price proposal within 48 hours.",
    url: "https://risonaitech.com/contact",
    images: [{ url: "https://risonaitech.com/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Rison AI Tech | Free AI Strategy Session",
    description: "Book a free 30-min strategy session. Fixed-price proposal in 48 hours. AI automation, SaaS, CRM for Indian businesses.",
    images: ["https://risonaitech.com/opengraph-image"],
  },
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://risonaitech.com/contact#page",
  name: "Contact Rison AI Tech",
  url: "https://risonaitech.com/contact",
  description:
    "Book a free 30-minute strategy call or send a project brief. Rison AI Tech delivers a fixed-price proposal within 48 hours.",
  mainEntity: {
    "@type": "LocalBusiness",
    "@id": "https://risonaitech.com/#business",
    name: "Rison AI Tech",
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
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      {/* SSR-visible contact details for crawlers */}
      <div className="sr-only" aria-hidden="false">
        <address>
          Rison AI Tech — 196, Ground Floor, New RK Puram, Panipat, Haryana 132103, India.
          Phone: +91 90504 86448. Email: hello@risonaitech.com. GSTIN: 06CDBPS8926D2ZE.
        </address>
      </div>
      <ContactForm />
    </>
  );
}
