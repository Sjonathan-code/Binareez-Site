import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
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
        title="Comment voulez-vous faire votre demande ?"
        description="Choisissez le parcours guidé si vous voulez être accompagné pas à pas, ou la demande manuelle si vous savez déjà quoi écrire."
        code="04"
      />
      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="space-y-5">
              <div className="rounded-2xl bg-[#14213D] p-6 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FCA311]">
                  Bon à savoir
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Pour accélérer le diagnostic, indiquez le matériel concerné, le système utilisé et
                  les messages d’erreur observés.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FCA311]">
                  Contact direct
                </p>
                <a
                  className="mt-3 block text-sm font-black text-[#14213D] underline"
                  href={`https://wa.me/${siteIdentity.contactPhoneInternational}`}
                >
                  WhatsApp : {siteIdentity.contactPhone}
                </a>
                <a
                  className="mt-2 block text-sm font-black text-[#14213D] underline"
                  href={`mailto:${siteIdentity.contactEmail}`}
                >
                  {siteIdentity.contactEmail}
                </a>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
