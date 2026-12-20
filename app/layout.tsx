import type { Metadata } from "next";
import localFont from "next/font/local";
import { company } from "./company";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: company.name + " | Maintenance industrielle à Berrechid",
  description:
    "PMI à Berrechid, Maroc. Installation de machines, automatisme, fabrication mécanique, hydraulique, carrosseries de camions et fournitures industrielles.",
  icons: { icon: "/images/pmi.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="bg-white font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
