import Link from "next/link";

interface ResourceCardProps {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
}

export function ResourceCard({ eyebrow, title, description, href }: Readonly<ResourceCardProps>) {
  return (
    <article className="card-shadow flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-6">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FCA311]">{eyebrow}</p>
      <h3 className="mt-3 text-xl font-black text-[#14213D]">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{description}</p>
      <Link className="mt-6 text-sm font-bold text-[#14213D] transition hover:text-[#FCA311]" href={href}>
        Lire la ressource <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
