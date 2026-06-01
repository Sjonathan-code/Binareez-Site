import type { Metadata } from "next";

import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { ResourceCard } from "@/components/ui/ResourceCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { resources } from "@/lib/resources";

export const metadata: Metadata = {
  title: "Ressources",
  description:
    "Guides pratiques, cas d’usage d’automatisation et outil de prédiagnostic informatique BINAREEZ.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Ressources"
        title="Des repères simples pour mieux comprendre votre besoin informatique."
        description="Guides pratiques, exemples d’automatisation et outil de prédiagnostic : commencez par les informations qui vous sont utiles."
        code="08"
      />

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="Documentation"
            title="Des ressources courtes, pensées pour le terrain."
            description="Chaque contenu apporte une première grille de lecture. Il ne remplace pas un diagnostic adapté à votre situation."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {resources.map((resource) => (
              <ResourceCard key={resource.href} {...resource} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 rounded-3xl bg-[#14213D] p-8 text-white md:grid-cols-[1fr_auto] md:items-center sm:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FCA311]">
              Outil interactif
            </p>
            <h2 className="mt-3 text-3xl font-black">Préparer un premier état des lieux.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
              Répondez à quelques questions pour obtenir une synthèse à transmettre si vous demandez
              de l’aide. L’outil fonctionne uniquement dans votre navigateur.
            </p>
          </div>
          <Button href="/outils/prediagnostic">Lancer le prédiagnostic</Button>
        </div>
      </section>
    </>
  );
}
