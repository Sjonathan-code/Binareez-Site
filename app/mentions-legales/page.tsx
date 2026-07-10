import type { Metadata } from "next";

import { PageHero } from "@/components/sections/PageHero";
import { siteIdentity } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site BINAREEZ.",
};

const legalSections = [
  ["Site", siteIdentity.brand],
  ["Éditeur du site", siteIdentity.ownerName],
  ["Statut juridique", siteIdentity.businessStatus],
  ["Responsable de publication", siteIdentity.publicationDirector],
  ["Adresse", siteIdentity.address],
  ["Téléphone", siteIdentity.contactPhone],
  ["Email", siteIdentity.contactEmail],
  ["Hébergeur", `${siteIdentity.hostName} — ${siteIdentity.hostAddress}`],
];

export default function LegalNoticePage() {
  return (
    <>
      <PageHero
        eyebrow="Informations légales"
        title="Mentions légales"
        description="Cette page regroupe les informations relatives à l’éditeur et à l’hébergement du site BINAREEZ."
        code="06"
      />
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-6 text-amber-900">
            Les informations administratives signalées comme étant à compléter doivent être
            renseignées avant la publication publique du site.
          </div>

          <dl className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6">
            {legalSections.map(([label, value]) => (
              <div className="grid gap-2 py-5 sm:grid-cols-[14rem_1fr]" key={label}>
                <dt className="text-sm font-black text-[#14213D]">{label}</dt>
                <dd className="text-sm leading-6 text-slate-600">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 space-y-8 text-sm leading-7 text-slate-600">
            <section>
              <h2 className="text-xl font-black text-[#14213D]">Propriété intellectuelle</h2>
              <p className="mt-3">
                Les textes, éléments graphiques et contenus présents sur ce site ne peuvent pas être
                reproduits ou réutilisés sans autorisation préalable, sauf disposition légale
                contraire.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-black text-[#14213D]">Responsabilité</h2>
              <p className="mt-3">
                Les informations publiées ont une vocation générale. Elles ne remplacent pas une
                analyse adaptée à votre environnement informatique et peuvent évoluer.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
