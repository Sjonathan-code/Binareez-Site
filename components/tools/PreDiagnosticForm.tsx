"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/Button";

const inputStyles =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#14213D] outline-none transition focus:border-[#FCA311] focus:ring-4 focus:ring-[#FCA311]/15";

interface DiagnosticSummary {
  lines: string[];
  recommendations: string[];
  urgent: boolean;
}

const symptomLabels: Record<string, string> = {
  slow: "Lenteur générale",
  startup: "Démarrage impossible ou instable",
  network: "Connexion internet ou réseau",
  software: "Logiciel bloqué ou erreur affichée",
  peripheral: "Périphérique non reconnu",
  other: "Autre situation",
};

const backupLabels: Record<string, string> = {
  yes: "Oui",
  no: "Non",
  unknown: "Je ne sais pas",
};

export function PreDiagnosticForm() {
  const [summary, setSummary] = useState<DiagnosticSummary | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const device = String(formData.get("device") ?? "");
    const symptom = String(formData.get("symptom") ?? "");
    const frequency = String(formData.get("frequency") ?? "");
    const backup = String(formData.get("backup") ?? "");
    const warning = String(formData.get("warning") ?? "");
    const details = String(formData.get("details") ?? "").trim();
    const urgent = warning !== "none";
    const recommendations = [];

    if (urgent) {
      recommendations.push(
        "Évitez les essais supplémentaires et demandez rapidement un avis adapté à la situation.",
      );
    } else {
      recommendations.push(
        "Notez l’heure et les actions réalisées si le problème se reproduit afin de faciliter le diagnostic.",
      );
    }

    if (backup === "no" || backup === "unknown") {
      recommendations.push(
        "Signalez l’absence de sauvegarde récente avant toute intervention susceptible de modifier le système.",
      );
    }

    if (symptom === "network") {
      recommendations.push(
        "Précisez si les autres appareils connectés au même réseau rencontrent aussi le problème.",
      );
    }

    if (symptom === "slow") {
      recommendations.push(
        "Indiquez si la lenteur apparaît dès le démarrage ou seulement pendant l’utilisation d’un logiciel précis.",
      );
    }

    setSummary({
      urgent,
      lines: [
        `Appareil : ${device}`,
        `Symptôme principal : ${symptomLabels[symptom]}`,
        `Fréquence : ${frequency}`,
        `Sauvegarde récente : ${backupLabels[backup]}`,
        `Signal préoccupant : ${warning === "none" ? "Aucun" : warning}`,
        `Précisions : ${details || "Aucune précision ajoutée"}`,
      ],
      recommendations,
    });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <form
        className="card-shadow rounded-2xl border border-slate-100 bg-white p-6 sm:p-8"
        onSubmit={handleSubmit}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-bold text-[#14213D]">
            Appareil concerné
            <select className={inputStyles} defaultValue="" name="device" required>
              <option disabled value="">
                Choisissez un appareil
              </option>
              <option value="Ordinateur fixe">Ordinateur fixe</option>
              <option value="Ordinateur portable">Ordinateur portable</option>
              <option value="Imprimante ou périphérique">Imprimante ou périphérique</option>
              <option value="Autre appareil">Autre appareil</option>
            </select>
          </label>
          <label className="text-sm font-bold text-[#14213D]">
            Symptôme principal
            <select className={inputStyles} defaultValue="" name="symptom" required>
              <option disabled value="">
                Choisissez un symptôme
              </option>
              <option value="slow">Lenteur générale</option>
              <option value="startup">Démarrage impossible ou instable</option>
              <option value="network">Connexion internet ou réseau</option>
              <option value="software">Logiciel bloqué ou erreur affichée</option>
              <option value="peripheral">Périphérique non reconnu</option>
              <option value="other">Autre situation</option>
            </select>
          </label>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-bold text-[#14213D]">
            Fréquence du problème
            <select className={inputStyles} defaultValue="" name="frequency" required>
              <option disabled value="">
                Choisissez une fréquence
              </option>
              <option value="Permanent">Permanent</option>
              <option value="Régulier">Régulier</option>
              <option value="Occasionnel">Occasionnel</option>
              <option value="Première apparition">Première apparition</option>
            </select>
          </label>
          <label className="text-sm font-bold text-[#14213D]">
            Sauvegarde récente des fichiers importants
            <select className={inputStyles} defaultValue="" name="backup" required>
              <option disabled value="">
                Choisissez une réponse
              </option>
              <option value="yes">Oui</option>
              <option value="no">Non</option>
              <option value="unknown">Je ne sais pas</option>
            </select>
          </label>
        </div>

        <label className="mt-5 block text-sm font-bold text-[#14213D]">
          Avez-vous observé l’un de ces signaux préoccupants ?
          <select className={inputStyles} defaultValue="none" name="warning">
            <option value="none">Aucun de ces signaux</option>
            <option value="Bruit mécanique inhabituel">Bruit mécanique inhabituel</option>
            <option value="Message de rançon ou chiffrement">Message de rançon ou chiffrement</option>
            <option value="Odeur, fumée ou chaleur anormale">Odeur, fumée ou chaleur anormale</option>
            <option value="Fichiers soudainement inaccessibles">Fichiers soudainement inaccessibles</option>
          </select>
        </label>

        <label className="mt-5 block text-sm font-bold text-[#14213D]">
          Précisions utiles
          <textarea
            className={`${inputStyles} min-h-32 resize-y`}
            name="details"
            placeholder="Depuis quand ? Après quelle action ? Quel message d’erreur voyez-vous ?"
          />
        </label>

        <div className="mt-6">
          <Button type="submit">Générer ma synthèse</Button>
        </div>
      </form>

      <aside className="rounded-2xl bg-[#14213D] p-6 text-white sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FCA311]">
          Synthèse locale
        </p>
        {summary ? (
          <>
            <h2 className="mt-3 text-2xl font-black">
              {summary.urgent ? "Un avis rapide est recommandé." : "Votre demande est mieux cadrée."}
            </h2>
            <ul className="mt-6 space-y-2 text-sm leading-6 text-slate-300">
              {summary.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="mt-6 border-t border-white/15 pt-5">
              <h3 className="font-black">Pour la suite</h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
                {summary.recommendations.map((recommendation) => (
                  <li className="flex gap-2" key={recommendation}>
                    <span aria-hidden="true" className="font-black text-[#FCA311]">
                      +
                    </span>
                    <span>{recommendation}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              className="mt-7 inline-flex rounded-lg bg-[#FCA311] px-5 py-3 text-sm font-bold text-[#14213D] transition hover:bg-[#ffb52d]"
              href="/contact"
            >
              Transmettre une demande
            </Link>
          </>
        ) : (
          <>
            <h2 className="mt-3 text-2xl font-black">Préparez un premier état des lieux.</h2>
            <p className="mt-4 text-sm leading-6 text-slate-300">
              Remplissez le formulaire pour obtenir une synthèse et quelques points d’attention.
              Aucune information ne quitte votre navigateur.
            </p>
          </>
        )}
      </aside>
    </div>
  );
}
