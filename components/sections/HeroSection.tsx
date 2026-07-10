import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="tech-grid relative overflow-hidden bg-[#14213D] px-5 py-20 text-white sm:px-8 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(252,163,17,0.18),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.12),transparent_24%)]" />
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="relative animate-rise">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FCA311]">
            Automatiser. Diagnostiquer. Simplifier.
          </p>
          <h1 className="text-balance mt-5 max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            BINAREEZ automatise, diagnostique et simplifie l’informatique du quotidien.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Des solutions concrètes pour les particuliers, les petites entreprises et les
            consultants IT : assistance, automatisation et outils pensés pour le terrain.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact">Parler de votre besoin</Button>
            <Button href="#expertises" variant="secondary">
              Découvrir BINAREEZ
            </Button>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md animate-rise-delay">
          <div className="absolute -inset-8 rounded-full bg-[#FCA311]/20 blur-3xl pulse-glow" />
          <div className="relative rounded-3xl border border-white/15 bg-[#0B1428]/90 p-6 shadow-2xl transition duration-300 hover:-translate-y-2 hover:border-[#FCA311]/40">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FCA311]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
              <span className="ml-auto text-[10px] font-bold tracking-[0.16em] text-slate-400">
                BINAREEZ.SYSTEM
              </span>
            </div>
            <div className="space-y-5 pt-6 font-mono text-xs sm:text-sm">
              <p className="text-slate-500">$ initialize --expertise</p>
              <HeroLine index="01" label="AUTOMATION" />
              <HeroLine index="02" label="SERVICE" />
              <HeroLine index="03" label="TEEKET" />
              <p className="pt-2 text-[#FCA311]">status: ready_to_simplify</p>
            </div>
          </div>
        </div>
      </div>
      <span className="sr-only" id="expertises">
        Nos expertises
      </span>
    </section>
  );
}

function HeroLine({ index, label }: Readonly<{ index: string; label: string }>) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[#FCA311]">{index}</span>
      <span className="h-px flex-1 bg-white/15" />
      <span className="font-bold tracking-[0.12em] text-white">{label}</span>
      <span className="text-emerald-400">OK</span>
    </div>
  );
}
