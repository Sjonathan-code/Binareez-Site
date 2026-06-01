import type { Metadata } from "next";

import { ResourceLayout } from "@/components/resources/ResourceLayout";
import { automationUseCases } from "@/lib/resources";

export const metadata: Metadata = {
  title: "Cas d’usage d’automatisation",
  description:
    "Exemples concrets de scripts, rapports automatisés et outils internes pour gagner du temps.",
};

export default function AutomationUseCasesPage() {
  return (
    <ResourceLayout
      eyebrow="Cas d’usage"
      title="Trois exemples concrets d’automatisation"
      introduction="Une automatisation utile répond à un irritant identifiable. Voici trois situations fréquentes où un outil ciblé peut rendre les opérations plus régulières et plus lisibles."
    >
      {automationUseCases.map((useCase, index) => (
        <section className="rounded-2xl border border-slate-200 bg-white p-6" key={useCase.title}>
          <p className="text-xs font-black text-[#FCA311]">
            CAS {String(index + 1).padStart(2, "0")}
          </p>
          <h2 className="mt-3">{useCase.title}</h2>
          <p>
            <strong>Contexte :</strong> {useCase.context}
          </p>
          <p>
            <strong>Réponse possible :</strong> {useCase.response}
          </p>
          <p>
            <strong>Bénéfice :</strong> {useCase.benefit}
          </p>
        </section>
      ))}
    </ResourceLayout>
  );
}
