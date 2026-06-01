import type { Metadata } from "next";

import { CTASection } from "@/components/sections/CTASection";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { ServiceList } from "@/components/ui/ServiceList";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { supportServices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Service",
  description:
    "Assistance informatique, dépannage PC, optimisation Windows, installation et conseil pour particuliers et petites entreprises.",
};

export default function ServicePage() {
  return (
    <>
      <PageHero
        eyebrow="BINAREEZ Service"
        title="Une assistance informatique accessible, rigoureuse et compréhensible."
        description="Dépannage, installation, optimisation ou conseil : vous obtenez une réponse claire, adaptée à votre contexte et expliquée sans détour."
        code="02"
      />
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionTitle
            eyebrow="Assistance de proximité"
            title="Résoudre le problème et vous aider à y voir plus clair."
            description="BINAREEZ intervient pour remettre votre environnement en état, améliorer son fonctionnement et vous guider vers des choix cohérents."
          />
          <div>
            <ServiceList items={supportServices} />
            <div className="mt-8">
              <div className="flex flex-wrap gap-3">
                <Button href="/prestations#service">Voir les prestations détaillées</Button>
                <Button href="/outils/prediagnostic" variant="dark">
                  Préparer un diagnostic
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTASection
        title="Besoin d’un diagnostic ou d’un conseil ?"
        description="Décrivez votre situation en quelques lignes. Nous commencerons par clarifier le besoin."
      />
    </>
  );
}
