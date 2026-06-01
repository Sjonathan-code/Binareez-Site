interface ServiceItem {
  title: string;
  description: string;
}

export function ServiceList({ items }: Readonly<{ items: ServiceItem[] }>) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((item, index) => (
        <article className="card-shadow rounded-2xl border border-slate-100 bg-white p-5" key={item.title}>
          <span className="font-mono text-xs font-black text-[#FCA311]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-4 text-lg font-black text-[#14213D]">{item.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
        </article>
      ))}
    </div>
  );
}
