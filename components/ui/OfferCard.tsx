import Link from "next/link";

interface OfferCardProps {
  code: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
}

export function OfferCard({ code, eyebrow, title, description, href }: Readonly<OfferCardProps>) {
  return (
    <article className="card-shadow group relative flex min-h-72 overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-[#FCA311]/60 hover:shadow-2xl hover:shadow-[#14213D]/12">
      <span className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#FCA311]/10 transition group-hover:scale-125" />
      <div className="relative flex w-full flex-col">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs font-bold text-[#FCA311]">{code}</span>
        <span className="h-px w-12 bg-slate-200 transition group-hover:bg-[#FCA311]" />
      </div>
      <p className="mt-8 text-xs font-bold uppercase tracking-[0.15em] text-slate-500">{eyebrow}</p>
      <h3 className="mt-3 text-2xl font-black text-[#14213D]">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{description}</p>
      <Link className="mt-6 text-sm font-bold text-[#14213D] transition hover:text-[#FCA311]" href={href}>
        Découvrir <span aria-hidden="true">→</span>
      </Link>
      </div>
    </article>
  );
}
