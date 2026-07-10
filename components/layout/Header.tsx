"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/Button";
import { navigation } from "@/lib/site";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/85 shadow-[0_14px_40px_rgba(20,33,61,0.08)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link className="group flex items-center gap-3" href="/">
          <Image
            alt=""
            className="h-11 w-11 rounded-xl object-cover shadow-md shadow-slate-900/10 transition group-hover:scale-105"
            height={44}
            priority
            src="/images/binareez-logo-light.jpg"
            width={44}
          />
          <span className="text-xl font-black tracking-[0.16em] text-[#14213D]">BINAREEZ</span>
        </Link>
        <nav
          aria-label="Navigation principale"
          className="order-3 w-full rounded-2xl border border-slate-200/70 bg-slate-50/80 p-1 md:order-2 md:w-auto"
        >
          <ul className="flex flex-wrap items-center justify-center gap-1 text-sm font-black text-slate-600">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                  className={[
                    "inline-flex rounded-xl px-3 py-2 transition hover:-translate-y-0.5 hover:bg-white hover:text-[#14213D] hover:shadow-sm",
                    isActivePath(pathname, item.href)
                      ? "bg-[#FCA311] text-[#14213D] shadow-md shadow-[#FCA311]/25"
                      : "",
                  ].join(" ")}
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="order-2 md:order-3">
          <Button className="shadow-lg shadow-[#FCA311]/25" href="/contact" size="small">
            Nous contacter
          </Button>
        </div>
      </div>
    </header>
  );
}

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}
