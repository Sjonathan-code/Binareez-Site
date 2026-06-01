interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  code: string;
  badge?: string;
}

export function PageHero({ eyebrow, title, description, code, badge }: Readonly<PageHeroProps>) {
  return (
    <section className="tech-grid overflow-hidden bg-[#14213D] px-5 py-18 text-white sm:px-8 lg:py-22">
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-10">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FCA311]">{eyebrow}</p>
          {badge ? (
            <span className="mt-5 inline-flex rounded-full border border-[#FCA311]/40 bg-[#FCA311]/10 px-3 py-1 text-xs font-bold text-[#FCA311]">
              {badge}
            </span>
          ) : null}
          <h1 className="text-balance mt-5 text-4xl font-black leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">{description}</p>
        </div>
        <span className="hidden font-mono text-9xl font-black leading-none text-white/5 lg:block">
          {code}
        </span>
      </div>
    </section>
  );
}
