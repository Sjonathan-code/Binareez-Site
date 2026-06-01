import type { Metadata } from "next";

import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceList } from "@/components/ui/ServiceList";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { teeketFeatures } from "@/lib/site";

export const metadata: Metadata = {
  title: "Teeket",
  description:
    "Découvrez la vision de Teeket, le futur assistant IT BINAREEZ pour les techniciens, consultants et administrateurs systèmes.",
};

export default function TeeketPage() {
  return (
    <>
      <PageHero
        eyebrow="BINAREEZ Assistant IT — Teeket"
        title="Un futur assistant IT conçu pour structurer les premiers diagnostics."
        description="Teeket est un projet en construction destiné aux techniciens, consultants et administrateurs systèmes qui veulent traiter les demandes courantes avec davantage de méthode."
        code="03"
        badge="Projet en construction"
      />
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionTitle
              eyebrow="La vision"
              title="Transformer une demande floue en procédure exploitable."
              description="Teeket devra aider à recueillir les informations utiles, guider les vérifications de niveau 1 et restituer un rapport lisible. L’objectif n’est pas de remplacer l’expertise, mais de mieux l’outiller."
            />
            <p className="mt-6 rounded-xl border-l-4 border-[#FCA311] bg-white p-5 text-sm leading-6 text-slate-600">
              Le produit évoluera progressivement. Cette page présente la direction de travail,
              pas encore un service disponible.
            </p>
          </div>
          <ServiceList items={teeketFeatures} />
        </div>
      </section>
      <CTASection
        title="Vous travaillez dans le support informatique ?"
        description="Partagez vos usages et vos irritants terrain pour contribuer à la réflexion autour de Teeket."
      />
    </>
  );
}
