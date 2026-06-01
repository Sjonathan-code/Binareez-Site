import { Button } from "@/components/ui/Button";

interface CTASectionProps {
  title?: string;
  description?: string;
}

export function CTASection({
  title = "Un besoin informatique à clarifier ?",
  description = "Présentez votre situation. BINAREEZ vous aide à identifier la prochaine étape utile.",
}: Readonly<CTASectionProps>) {
  return (
    <section className="bg-[#FCA311] px-5 py-14 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#14213D]/70">
            Parlons-en
          </p>
          <h2 className="mt-2 max-w-2xl text-3xl font-black text-[#14213D]">{title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#14213D]/80">{description}</p>
        </div>
        <Button href="/contact" variant="dark">
          Contacter BINAREEZ
        </Button>
      </div>
    </section>
  );
}
