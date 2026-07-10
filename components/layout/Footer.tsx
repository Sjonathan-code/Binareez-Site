import Image from "next/image";
import Link from "next/link";

import { footerNavigation, legalNavigation, siteIdentity } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-[#0B1428] px-5 py-10 text-white sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link className="flex items-center gap-3" href="/">
            <Image
              alt=""
              className="h-10 w-10 rounded-lg object-cover"
              height={40}
              src="/images/binareez-logo-dark.png"
              width={40}
            />
            <span className="text-lg font-black tracking-[0.12em]">BINAREEZ</span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-400">
            Automatisation, assistance informatique et conception d’outils pour rendre la technique
            plus simple à maîtriser.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FCA311]">Navigation</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-300">
            {footerNavigation.map((item) => (
              <li key={item.href}>
                <Link className="transition hover:text-white" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FCA311]">Contact</p>
          <a
            className="mt-4 block text-sm text-slate-300 transition hover:text-white"
            href={`https://wa.me/${siteIdentity.contactPhoneInternational}`}
          >
            WhatsApp : {siteIdentity.contactPhone}
          </a>
          <a
            className="mt-2 block text-sm text-slate-300 transition hover:text-white"
            href={`mailto:${siteIdentity.contactEmail}`}
          >
            {siteIdentity.contactEmail}
          </a>
          {siteIdentity.contactEmailIsProvisional ? (
            <p className="mt-2 text-xs leading-5 text-amber-300">
              Canal de contact en cours de finalisation.
            </p>
          ) : null}
          <p className="mt-3 text-xs leading-5 text-slate-400">{siteIdentity.address}</p>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-3 border-t border-white/10 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} BINAREEZ. Tous droits réservés.</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {legalNavigation.map((item) => (
            <li key={item.href}>
              <Link className="transition hover:text-white" href={item.href}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
