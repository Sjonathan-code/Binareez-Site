import type { ReactNode } from "react";

import { Button } from "@/components/ui/Button";

interface ResourceLayoutProps {
  children: ReactNode;
  eyebrow: string;
  title: string;
  introduction: string;
}

export function ResourceLayout({
  children,
  eyebrow,
  title,
  introduction,
}: Readonly<ResourceLayoutProps>) {
  return (
    <article className="px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FCA311]">{eyebrow}</p>
        <h1 className="text-balance mt-4 text-4xl font-black leading-tight text-[#14213D] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">{introduction}</p>
        <div className="resource-content mt-12 space-y-9">{children}</div>
        <div className="mt-12 flex flex-wrap gap-3 border-t border-slate-200 pt-8">
          <Button href="/ressources" variant="dark">
            Retour aux ressources
          </Button>
          <Button href="/contact">Parler de votre besoin</Button>
        </div>
      </div>
    </article>
  );
}
