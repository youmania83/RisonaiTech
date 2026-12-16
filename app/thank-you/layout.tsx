import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Thank You | RisonAI Tech" },
  description: "Confirmation page for inquiries submitted to RisonAI Tech.",
  alternates: { canonical: "/thank-you" },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function ThankYouLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
