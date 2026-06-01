import { CTASection } from "@/components/sections/CTASection";
import { HeroSection } from "@/components/sections/HeroSection";
import { OfferCard } from "@/components/ui/OfferCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { audiences, benefits, offers } from "@/lib/site";

export default function Home() {
  return (
    <>
      <HeroSection />

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="Trois expertises, une direction"
            title="L’informatique devient plus claire quand les bons outils sont au bon endroit."
            description="BINAREEZ réunit assistance de proximité, automatisation pragmatique et conception d’un futur assistant IT."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {offers.map((offer) => (
              <OfferCard key={offer.href} {...offer} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionTitle
              eyebrow="Pourquoi BINAREEZ ?"
              title="Une approche technique, expliquée simplement."
              description="Chaque intervention part d’un besoin concret : comprendre, résoudre et rendre la suite plus fluide."
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <article
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                key={benefit.title}
              >
                <span className="text-sm font-black text-[#FCA311]">{benefit.index}</span>
                <h3 className="mt-3 text-lg font-bold text-[#14213D]">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dot-grid px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="Pour qui ?"
            title="Des réponses adaptées à votre quotidien informatique."
            description="BINAREEZ s’adresse aux utilisateurs comme aux professionnels qui cherchent un accompagnement lisible et efficace."
            align="center"
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {audiences.map((audience) => (
              <article className="card-shadow rounded-2xl bg-white p-6" key={audience.title}>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FCA311]">
                  {audience.label}
                </p>
                <h3 className="mt-3 text-xl font-bold text-[#14213D]">{audience.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{audience.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
