interface ServiceDetail {
  title: string;
  summary: string;
  examples: string[];
}

export function ServiceDetails({ items }: Readonly<{ items: ServiceDetail[] }>) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map((item, index) => (
        <article
          className="card-shadow rounded-2xl border border-slate-100 bg-white p-6"
          key={item.title}
        >
          <span className="font-mono text-xs font-black text-[#FCA311]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-4 text-xl font-black text-[#14213D]">{item.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">{item.summary}</p>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#14213D]">
            Exemples de besoins
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
            {item.examples.map((example) => (
              <li className="flex gap-2" key={example}>
                <span aria-hidden="true" className="font-black text-[#FCA311]">
                  +
                </span>
                <span>{example}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
