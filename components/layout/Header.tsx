import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { navigation } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link className="flex items-center gap-3" href="/">
          <Image
            alt=""
            className="h-10 w-10 rounded-lg object-cover"
            height={40}
            priority
            src="/images/binareez-logo-light.jpg"
            width={40}
          />
          <span className="text-lg font-black tracking-[0.12em] text-[#14213D]">BINAREEZ</span>
        </Link>
        <nav aria-label="Navigation principale" className="order-3 w-full md:order-2 md:w-auto">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-bold text-slate-600">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link className="transition hover:text-[#FCA311]" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="order-2 md:order-3">
          <Button href="/contact" size="small">
            Nous contacter
          </Button>
        </div>
      </div>
    </header>
  );
}
