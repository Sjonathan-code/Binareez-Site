import type { Metadata } from "next";

import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { ServiceList } from "@/components/ui/ServiceList";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { automationServices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Automation",
  description:
    "Automatisation informatique, scripts, diagnostics et rapports pour gagner du temps sur les tâches répétitives.",
};

export default function AutomationPage() {
  return (
    <>
      <PageHero
        eyebrow="BINAREEZ Automation"
        title="Automatiser les tâches répétitives. Garder le contrôle sur l’essentiel."
        description="Des scripts et outils internes conçus pour réduire les manipulations inutiles, fiabiliser les opérations et rendre les diagnostics plus rapides."
        code="01"
      />
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionTitle
            eyebrow="Solutions pragmatiques"
            title="Des outils utiles dès la première exécution."
            description="Chaque automatisation vise un gain concret : moins d’erreurs, plus de visibilité et davantage de temps pour les sujets qui demandent une vraie expertise."
          />
          <div>
            <ServiceList items={automationServices} />
            <div className="mt-8">
              <div className="flex flex-wrap gap-3">
                <Button href="/prestations#automation">Voir les prestations détaillées</Button>
                <Button href="/ressources/cas-usage-automatisation" variant="dark">
                  Voir les cas d’usage
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTASection
        title="Une tâche vous fait perdre du temps chaque semaine ?"
        description="Parlons de votre besoin et identifions ce qui peut être automatisé simplement."
      />
    </>
  );
}
