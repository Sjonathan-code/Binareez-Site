import type { Metadata } from "next";
import type { ReactNode } from "react";

import { SiteEffects } from "@/components/effects/SiteEffects";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "BINAREEZ — Services informatiques, automatisation et assistant IT",
    template: "%s | BINAREEZ",
  },
  description:
    "BINAREEZ aide les particuliers, entreprises et consultants IT à diagnostiquer, automatiser et résoudre plus rapidement les problèmes informatiques du quotidien.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <SiteEffects />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
