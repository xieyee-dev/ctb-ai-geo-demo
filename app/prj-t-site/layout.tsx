import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prj T | Konsultasi via WhatsApp",
  description:
    "Prj T landing page untuk konsultasi finansial via WhatsApp. Proses jelas, ramah pemula, dan respons cepat.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Prj T | Konsultasi via WhatsApp",
    description:
      "Konsultasi 1-on-1 via WhatsApp. Proses jelas, ramah pemula, dan didampingi tim responsif.",
    type: "website",
  },
};

export default function PrjTSiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}