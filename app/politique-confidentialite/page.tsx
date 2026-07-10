import type { Metadata } from "next";

import { PageHero } from "@/components/sections/PageHero";
import { siteIdentity } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité du site BINAREEZ.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Données personnelles"
        title="Politique de confidentialité"
        description="Cette page explique comment les informations transmises à BINAREEZ sont utilisées."
        code="07"
      />
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl space-y-8 text-sm leading-7 text-slate-600">
          <section>
            <h2 className="text-xl font-black text-[#14213D]">Formulaire de contact</h2>
            <p className="mt-3">
              Le formulaire présent sur ce site prépare un message dans votre navigateur et propose
              ensuite WhatsApp, SMS ou email. Aucune donnée n’est enregistrée par le site et aucun
              message n’est envoyé automatiquement. Vous choisissez d’envoyer ou non le message.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-black text-[#14213D]">Utilisation des informations</h2>
            <p className="mt-3">
              Les informations que vous envoyez volontairement par email sont utilisées uniquement
              pour comprendre votre demande, vous répondre et organiser la suite éventuelle de
              l’échange.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-black text-[#14213D]">Durée de conservation</h2>
            <p className="mt-3">
              Les emails reçus sont conservés pendant la durée nécessaire au traitement de la
              demande et au suivi de la relation, puis supprimés lorsqu’ils ne sont plus utiles,
              sous réserve des obligations légales applicables.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-black text-[#14213D]">Cookies et mesure d’audience</h2>
            <p className="mt-3">
              Le site ne dépose actuellement aucun cookie de mesure d’audience, de publicité ou de
              personnalisation.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-black text-[#14213D]">Outil local de prédiagnostic</h2>
            <p className="mt-3">
              L’outil de prédiagnostic fonctionne uniquement dans votre navigateur. Les réponses
              saisies ne sont ni enregistrées ni transmises au site. N’y renseignez aucun mot de
              passe ou donnée sensible.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-black text-[#14213D]">Vos droits</h2>
            <p className="mt-3">
              Pour toute question relative à vos données ou pour exercer vos droits, contactez
              BINAREEZ à l’adresse{" "}
              <a className="font-bold text-[#14213D] underline" href={`mailto:${siteIdentity.contactEmail}`}>
                {siteIdentity.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
