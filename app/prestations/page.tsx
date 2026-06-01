import type { Metadata } from "next";

import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceDetails } from "@/components/ui/ServiceDetails";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { automationServiceDetails, supportServiceDetails } from "@/lib/site";

export const metadata: Metadata = {
  title: "Prestations",
  description:
    "Découvrez les prestations BINAREEZ en automatisation, diagnostic, dépannage informatique, installation et conseil.",
};

export default function PrestationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Prestations"
        title="Des interventions ciblées pour résoudre, simplifier et mieux anticiper."
        description="BINAREEZ accompagne les besoins du quotidien avec une approche lisible : comprendre le contexte, proposer une réponse adaptée et documenter la suite utile."
        code="05"
      />

      <section className="scroll-mt-24 px-5 py-20 sm:px-8" id="automation">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="BINAREEZ Automation"
            title="Automatiser ce qui mérite de l’être."
            description="Les prestations d’automatisation sont définies selon votre environnement et le temps réellement perdu sur les opérations répétitives."
          />
          <div className="mt-10">
            <ServiceDetails items={automationServiceDetails} />
          </div>
        </div>
      </section>

      <section className="scroll-mt-24 bg-white px-5 py-20 sm:px-8" id="service">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="BINAREEZ Service"
            title="Retrouver un environnement informatique plus fiable."
            description="Les interventions de service commencent par une clarification du besoin. La réponse dépend ensuite du matériel, du contexte et du niveau d’accompagnement attendu."
          />
          <div className="mt-10">
            <ServiceDetails items={supportServiceDetails} />
          </div>
        </div>
      </section>

      <CTASection
        title="Vous ne savez pas encore quelle prestation correspond à votre besoin ?"
        description="Décrivez simplement votre situation. La première étape consiste à poser le bon diagnostic."
      />
    </>
  );
}
