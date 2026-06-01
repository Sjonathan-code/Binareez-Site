import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { siteIdentity } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez BINAREEZ pour un besoin d’assistance informatique, d’automatisation ou pour échanger autour de Teeket.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Décrivez votre besoin. Commençons par le rendre clair."
        description="Assistance, automatisation ou échange autour de Teeket : laissez quelques informations pour préparer la suite."
        code="04"
      />
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionTitle
              eyebrow="Votre demande"
              title="Quelques lignes suffisent pour commencer."
              description="Renseignez le formulaire pour préparer un email structuré dans votre logiciel de messagerie. Vous pourrez le relire avant de l’envoyer."
            />
            <div className="mt-8 rounded-2xl bg-[#14213D] p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FCA311]">
                Bon à savoir
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Pour accélérer le diagnostic, indiquez le matériel concerné, le système utilisé et
                les messages d’erreur observés.
              </p>
            </div>
            <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FCA311]">
                Contact direct
              </p>
              <a
                className="mt-3 block text-sm font-black text-[#14213D] underline"
                href={`mailto:${siteIdentity.contactEmail}`}
              >
                {siteIdentity.contactEmail}
              </a>
              {siteIdentity.contactEmailIsProvisional ? (
                <p className="mt-3 text-xs leading-5 text-amber-700">
                  Adresse provisoire à confirmer avant publication publique.
                </p>
              ) : null}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
