"use client";

import Link from "next/link";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { siteIdentity } from "@/lib/site";

const inputStyles =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#14213D] outline-none transition focus:border-[#FCA311] focus:ring-4 focus:ring-[#FCA311]/15";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const requestType = String(formData.get("requestType") ?? "");
    const message = String(formData.get("message") ?? "");
    const subject = `[BINAREEZ] ${requestType} — ${name}`;
    const body = [
      `Nom : ${name}`,
      `Email de réponse : ${email}`,
      `Type de demande : ${requestType}`,
      "",
      "Message :",
      message,
    ].join("\n");

    window.location.href = `mailto:${siteIdentity.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      className="card-shadow rounded-2xl border border-slate-100 bg-white p-6 sm:p-8"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-bold text-[#14213D]">
          Nom
          <input
            className={inputStyles}
            name="name"
            placeholder="Votre nom"
            required
            type="text"
          />
        </label>
        <label className="text-sm font-bold text-[#14213D]">
          Email
          <input
            className={inputStyles}
            name="email"
            placeholder="vous@exemple.fr"
            required
            type="email"
          />
        </label>
      </div>
      <label className="mt-5 block text-sm font-bold text-[#14213D]">
        Type de demande
        <select className={inputStyles} defaultValue="" name="requestType" required>
          <option disabled value="">
            Choisissez une catégorie
          </option>
          <option>Automatisation</option>
          <option>Assistance informatique</option>
          <option>Teeket</option>
          <option>Autre demande</option>
        </select>
      </label>
      <label className="mt-5 block text-sm font-bold text-[#14213D]">
        Message
        <textarea
          className={`${inputStyles} min-h-36 resize-y`}
          name="message"
          placeholder="Expliquez brièvement votre contexte et votre besoin."
          required
        />
      </label>
      <label className="mt-5 flex gap-3 text-xs leading-5 text-slate-600">
        <input className="mt-1 h-4 w-4 accent-[#FCA311]" required type="checkbox" />
        <span>
          J’accepte que les informations renseignées soient intégrées à l’email préparé dans mon
          logiciel de messagerie. Voir la{" "}
          <Link className="font-bold text-[#14213D] underline" href="/politique-confidentialite">
            politique de confidentialité
          </Link>
          .
        </span>
      </label>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button type="submit">Préparer l’email</Button>
        <p className="text-xs leading-5 text-slate-500">
          Votre logiciel de messagerie s’ouvrira avec un message prérempli. Vous gardez la main sur
          l’envoi.
        </p>
      </div>
    </form>
  );
}
