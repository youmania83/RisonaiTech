import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Thank You | Rison AI Tech" },
  description: "Confirmation page for inquiries submitted to Rison AI Tech.",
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
