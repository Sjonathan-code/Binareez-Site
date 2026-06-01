import type { Metadata } from "next";

import { PageHero } from "@/components/sections/PageHero";
import { PreDiagnosticForm } from "@/components/tools/PreDiagnosticForm";

export const metadata: Metadata = {
  title: "Outil de prédiagnostic",
  description:
    "Préparez une première synthèse de votre problème informatique avec l’outil de prédiagnostic local BINAREEZ.",
};

export default function PreDiagnosticPage() {
  return (
    <>
      <PageHero
        eyebrow="Outil de prédiagnostic"
        title="Clarifiez votre problème avant de demander de l’aide."
        description="Répondez à quelques questions pour préparer une synthèse. Aucune information n’est envoyée ou enregistrée par le site."
        code="09"
      />
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-6 text-amber-900">
            Cet outil fournit uniquement une aide à la description. Il ne remplace pas un diagnostic
            technique et ne vous demande aucune manipulation intrusive.
          </div>
          <PreDiagnosticForm />
        </div>
      </section>
    </>
  );
}
