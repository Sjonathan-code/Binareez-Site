import type { Metadata } from "next";

import { ResourceLayout } from "@/components/resources/ResourceLayout";

export const metadata: Metadata = {
  title: "Préparer une demande de diagnostic",
  description:
    "Les informations utiles à préparer avant une demande de diagnostic ou de dépannage informatique.",
};

export default function PrepareDiagnosticPage() {
  return (
    <ResourceLayout
      eyebrow="Guide pratique"
      title="Préparer une demande de diagnostic informatique"
      introduction="Un problème bien décrit est souvent plus rapide à traiter. Quelques informations simples permettent de commencer avec une vision plus nette de la situation."
    >
      <section>
        <h2>1. Décrivez le symptôme avec vos mots</h2>
        <p>
          Notez ce que vous observez : lenteur, écran inhabituel, logiciel bloqué, perte de connexion
          ou message d’erreur. Une photo du message exact peut être utile.
        </p>
      </section>
      <section>
        <h2>2. Repérez le moment où le problème apparaît</h2>
        <p>
          Indiquez si le problème survient au démarrage, pendant une action précise ou de manière
          aléatoire. Précisez aussi sa fréquence et depuis quand il existe.
        </p>
      </section>
      <section>
        <h2>3. Rassemblez les informations de base</h2>
        <ul>
          <li>Type d’appareil et modèle si vous le connaissez</li>
          <li>Version de Windows ou du système utilisé</li>
          <li>Logiciel concerné et action réalisée au moment du problème</li>
          <li>Présence ou non d’une sauvegarde récente des fichiers importants</li>
        </ul>
      </section>
      <section>
        <h2>4. Évitez les manipulations risquées</h2>
        <p>
          Si vos données semblent menacées, si le disque fait un bruit inhabituel ou si le poste
          affiche un message de chiffrement ou de rançon, arrêtez les essais improvisés et demandez
          conseil rapidement.
        </p>
      </section>
    </ResourceLayout>
  );
}
