import type { Metadata } from "next";

import { ResourceLayout } from "@/components/resources/ResourceLayout";

export const metadata: Metadata = {
  title: "Identifier une tâche à automatiser",
  description:
    "Une méthode simple pour identifier les tâches informatiques répétitives qui méritent une automatisation.",
};

export default function IdentifyAutomationPage() {
  return (
    <ResourceLayout
      eyebrow="Automation"
      title="Identifier une tâche qui mérite d’être automatisée"
      introduction="L’objectif n’est pas d’automatiser tout ce qui bouge. Une bonne automatisation vise une tâche stable, répétitive et suffisamment coûteuse en temps ou en erreurs."
    >
      <section>
        <h2>Commencez par trois questions</h2>
        <ul>
          <li>La tâche revient-elle plusieurs fois par semaine ou par mois ?</li>
          <li>Les étapes sont-elles assez similaires d’une exécution à l’autre ?</li>
          <li>Un oubli ou une erreur de saisie a-t-il un coût réel ?</li>
        </ul>
      </section>
      <section>
        <h2>Repérez les bons candidats</h2>
        <p>
          Les collectes d’informations, les contrôles de base, les renommages de fichiers, les
          installations répétitives et la génération de rapports sont souvent de bons points de
          départ.
        </p>
      </section>
      <section>
        <h2>Gardez une validation humaine quand elle compte</h2>
        <p>
          Une automatisation utile doit rester compréhensible. Les opérations sensibles, notamment
          les suppressions, les modifications de comptes et les changements de configuration,
          méritent une confirmation explicite et une trace lisible.
        </p>
      </section>
      <section>
        <h2>Mesurez le gain attendu</h2>
        <p>
          Notez la durée actuelle, la fréquence et les erreurs courantes. Cette base permet de
          vérifier si le script ou l’outil apporte réellement une amélioration.
        </p>
      </section>
    </ResourceLayout>
  );
}
