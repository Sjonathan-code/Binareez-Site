"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { buildContactMessage, submitContactRequest } from "@/lib/contact";
import type { ContactMode, ContactRequestPayload, InterventionType } from "@/lib/contact";

const inputStyles =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#14213D] outline-none transition focus:border-[#FCA311] focus:ring-4 focus:ring-[#FCA311]/15";

const devices = ["Ordinateur Windows", "Mac", "Téléphone", "Imprimante", "Internet / Wi-Fi", "Autre"];

const computerIssues = [
  "Il est lent",
  "Il ne démarre plus",
  "Il chauffe ou fait du bruit",
  "Il y a des virus ou des pubs",
  "Je n’ai plus de place",
  "J’ai perdu des fichiers",
  "Je veux changer une pièce",
  "Autre problème",
];

const genericIssues = [
  "Ça ne fonctionne plus",
  "C’est lent ou instable",
  "Je veux installer ou configurer quelque chose",
  "J’ai besoin d’un conseil",
  "Autre problème",
];

const urgencies = ["Oui, dès que possible", "Cette semaine", "Pas urgent"];

const interventionOptions: Array<{ label: string; value: InterventionType }> = [
  { label: "À distance", value: "remote" },
  { label: "À domicile", value: "home" },
  { label: "Je ne sais pas encore", value: "unknown" },
];

interface GuidedState {
  device: string;
  issue: string;
  urgency: string;
  interventionType: InterventionType;
  address: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  extraDetails: string;
}

const initialGuidedState: GuidedState = {
  device: "",
  issue: "",
  urgency: "",
  interventionType: "unknown",
  address: "",
  email: "",
  phone: "",
  firstName: "",
  lastName: "",
  extraDetails: "",
};

export function ContactForm() {
  const [mode, setMode] = useState<ContactMode | null>(null);
  const [readyRequest, setReadyRequest] = useState<ContactRequestPayload | null>(null);

  if (!mode) {
    return (
      <div className="grid gap-5 lg:grid-cols-2">
        <ContactChoiceCard
          description="Le moyen le plus rapide pour faire une demande détaillée sans se prendre la tête."
          label="Parcours guidé"
          onClick={() => {
            setReadyRequest(null);
            setMode("guided");
          }}
        />
        <ContactChoiceCard
          description="Vous savez déjà quoi écrire ? Faites votre demande librement."
          label="Demande manuelle"
          onClick={() => {
            setReadyRequest(null);
            setMode("manual");
          }}
        />
      </div>
    );
  }

  return (
    <div>
      <button
        className="mb-5 text-sm font-black text-[#14213D] transition hover:text-[#FCA311]"
        onClick={() => {
          setMode(null);
          setReadyRequest(null);
        }}
        type="button"
      >
        ← Revenir au choix
      </button>
      {readyRequest ? <SendOptions payload={readyRequest} /> : null}
      {mode === "manual" ? (
        <ManualRequestForm onReady={setReadyRequest} />
      ) : (
        <GuidedRequestWizard onReady={setReadyRequest} />
      )}
    </div>
  );
}

function ContactChoiceCard({
  description,
  label,
  onClick,
}: Readonly<{ description: string; label: string; onClick: () => void }>) {
  return (
    <button
      className="card-shadow group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 text-left transition duration-300 hover:-translate-y-2 hover:border-[#FCA311]/60 hover:shadow-2xl hover:shadow-[#14213D]/12"
      onClick={onClick}
      type="button"
    >
      <span className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#FCA311]/10 transition group-hover:scale-125" />
      <span className="relative inline-flex rounded-full bg-[#14213D] px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-[#FCA311]">
        Contact
      </span>
      <h2 className="relative mt-5 text-2xl font-black text-[#14213D]">{label}</h2>
      <p className="relative mt-3 text-sm leading-6 text-slate-600">{description}</p>
      <span className="relative mt-6 inline-flex text-sm font-black text-[#14213D] transition group-hover:text-[#FCA311]">
        Commencer →
      </span>
    </button>
  );
}

function ManualRequestForm({ onReady }: Readonly<{ onReady: (payload: ContactRequestPayload) => void }>) {
  const [interventionType, setInterventionType] = useState<InterventionType>("unknown");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const payload: ContactRequestPayload = {
      mode: "manual",
      contact: {
        email: getFormValue(formData, "email"),
        phone: getFormValue(formData, "phone"),
        firstName: getFormValue(formData, "firstName"),
        lastName: getFormValue(formData, "lastName"),
      },
      intervention: {
        type: interventionType,
        address: interventionType === "home" ? getFormValue(formData, "address") : undefined,
      },
      manualMessage: getFormValue(formData, "message"),
      createdAt: new Date().toISOString(),
    };

    onReady(payload);
  }

  return (
    <form
      className="card-shadow rounded-3xl border border-slate-100 bg-white p-6 sm:p-8"
      onSubmit={handleSubmit}
    >
      <FormHeader
        description="Quelques champs seulement. Vous choisirez ensuite WhatsApp, SMS ou email pour envoyer le message."
        eyebrow="Demande manuelle"
        title="Expliquez votre problème avec vos mots."
      />
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <TextField label="Email" name="email" placeholder="vous@exemple.fr" required type="email" />
        <TextField label="Téléphone" name="phone" placeholder="06 00 00 00 00" required type="tel" />
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <TextField label="Prénom optionnel" name="firstName" placeholder="Votre prénom" />
        <TextField label="Nom optionnel" name="lastName" placeholder="Votre nom" />
      </div>
      <label className="mt-5 block text-sm font-bold text-[#14213D]">
        Type d’intervention
        <select
          className={inputStyles}
          name="interventionType"
          onChange={(event) => setInterventionType(event.target.value as InterventionType)}
          value={interventionType}
        >
          {interventionOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      {interventionType === "home" ? (
        <TextField
          className="mt-5"
          label="Adresse"
          name="address"
          placeholder="Votre adresse pour l’intervention"
          required
        />
      ) : null}
      <label className="mt-5 block text-sm font-bold text-[#14213D]">
        Votre message
        <textarea
          className={`${inputStyles} min-h-36 resize-y`}
          name="message"
          placeholder="Expliquez votre problème avec vos mots…"
          required
        />
      </label>
      <div className="mt-7 flex flex-wrap items-center gap-4">
        <Button type="submit">Envoyer ma demande</Button>
        <p className="max-w-md text-xs leading-5 text-slate-500">
          Vous pourrez ensuite choisir WhatsApp, SMS ou email. Le message sera préparé pour vous.
        </p>
      </div>
    </form>
  );
}

function GuidedRequestWizard({ onReady }: Readonly<{ onReady: (payload: ContactRequestPayload) => void }>) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<GuidedState>(initialGuidedState);
  const issueOptions = isComputer(data.device) ? computerIssues : genericIssues;
  const canContinue = getCanContinue(step, data);
  const totalSteps = 6;

  const payload = useMemo<ContactRequestPayload>(
    () => ({
      mode: "guided",
      contact: {
        email: data.email,
        phone: data.phone,
        firstName: data.firstName,
        lastName: data.lastName,
      },
      intervention: {
        type: data.interventionType,
        address: data.interventionType === "home" ? data.address : undefined,
      },
      guidedData: {
        device: data.device,
        issue: data.issue,
        urgency: data.urgency,
        extraDetails: data.extraDetails,
      },
      createdAt: new Date().toISOString(),
    }),
    [data],
  );

  function updateData(partial: Partial<GuidedState>) {
    setData((current) => ({ ...current, ...partial }));
  }

  function handleConfirm() {
    onReady(payload);
  }

  return (
    <div className="card-shadow rounded-3xl border border-slate-100 bg-white p-6 sm:p-8">
      <FormHeader
        description="Répondez à une question à la fois. Pas besoin de connaître les bons mots techniques."
        eyebrow={`Étape ${step + 1} sur ${totalSteps}`}
        title="Parcours guidé"
      />
      <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-[#FCA311] transition-all"
          style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
        />
      </div>

      <div className="mt-8">
        {step === 0 ? (
          <ChoiceStep
            options={devices}
            title="Quel appareil pose problème ?"
            value={data.device}
            onChange={(device) => updateData({ device, issue: "" })}
          />
        ) : null}
        {step === 1 ? (
          <div>
            <ChoiceStep
              options={issueOptions}
              title="Qu’est-ce qui se passe ?"
              value={data.issue}
              onChange={(issue) => updateData({ issue })}
            />
            <label className="mt-5 block text-sm font-bold text-[#14213D]">
              Précision optionnelle
              <textarea
                className={`${inputStyles} min-h-24 resize-y`}
                name="extraDetails"
                onChange={(event) => updateData({ extraDetails: event.target.value })}
                placeholder="Ajoutez un détail si vous voulez…"
                value={data.extraDetails}
              />
            </label>
            {isComputer(data.device) ? <DiagnosticToolNotice device={data.device} /> : null}
          </div>
        ) : null}
        {step === 2 ? (
          <ChoiceStep
            options={urgencies}
            title="C’est urgent ?"
            value={data.urgency}
            onChange={(urgency) => updateData({ urgency })}
          />
        ) : null}
        {step === 3 ? (
          <div>
            <ChoiceStep
              options={interventionOptions.map((option) => option.label)}
              title="Comment voulez-vous être aidé ?"
              value={formatIntervention(data.interventionType)}
              onChange={(label) => {
                const option = interventionOptions.find((item) => item.label === label);
                updateData({ interventionType: option?.value ?? "unknown" });
              }}
            />
            {data.interventionType === "home" ? (
              <TextField
                className="mt-5"
                label="Adresse"
                name="guidedAddress"
                onChange={(value) => updateData({ address: value })}
                placeholder="Votre adresse pour l’intervention"
                required
                value={data.address}
              />
            ) : null}
          </div>
        ) : null}
        {step === 4 ? (
          <div>
            <h3 className="text-2xl font-black text-[#14213D]">Comment vous recontacter ?</h3>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <TextField
                label="Email"
                name="guidedEmail"
                onChange={(value) => updateData({ email: value })}
                placeholder="vous@exemple.fr"
                required
                type="email"
                value={data.email}
              />
              <TextField
                label="Téléphone"
                name="guidedPhone"
                onChange={(value) => updateData({ phone: value })}
                placeholder="06 00 00 00 00"
                required
                type="tel"
                value={data.phone}
              />
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <TextField
                label="Prénom optionnel"
                name="guidedFirstName"
                onChange={(value) => updateData({ firstName: value })}
                placeholder="Votre prénom"
                value={data.firstName}
              />
              <TextField
                label="Nom optionnel"
                name="guidedLastName"
                onChange={(value) => updateData({ lastName: value })}
                placeholder="Votre nom"
                value={data.lastName}
              />
            </div>
          </div>
        ) : null}
        {step === 5 ? <SummaryStep payload={payload} /> : null}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
        <button
          className="text-sm font-black text-slate-500 transition hover:text-[#14213D]"
          disabled={step === 0}
          onClick={() => setStep((current) => Math.max(0, current - 1))}
          type="button"
        >
          Retour
        </button>
        {step < totalSteps - 1 ? (
          <Button disabled={!canContinue} onClick={() => setStep((current) => current + 1)} type="button">
            Continuer
          </Button>
        ) : (
          <Button onClick={handleConfirm} type="button">
            Confirmer et envoyer
          </Button>
        )}
      </div>
    </div>
  );
}

function ChoiceStep({
  options,
  title,
  value,
  onChange,
}: Readonly<{ options: string[]; title: string; value: string; onChange: (value: string) => void }>) {
  return (
    <div>
      <h3 className="text-2xl font-black text-[#14213D]">{title}</h3>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {options.map((option) => {
          const selected = option === value;

          return (
            <button
              className={[
                "rounded-2xl border p-4 text-left text-sm font-black transition hover:-translate-y-0.5 hover:border-[#FCA311] hover:bg-amber-50",
                selected
                  ? "border-[#FCA311] bg-[#FCA311]/15 text-[#14213D] shadow-md shadow-[#FCA311]/15"
                  : "border-slate-200 bg-white text-slate-600",
              ].join(" ")}
              key={option}
              onClick={() => onChange(option)}
              type="button"
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function DiagnosticToolNotice({ device }: Readonly<{ device: string }>) {
  return (
    <div className="mt-6 rounded-2xl border border-[#FCA311]/40 bg-amber-50 p-5">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-[#B45309]">
        Pré-diagnostic
      </p>
      <p className="mt-3 text-sm leading-6 text-amber-900">
        Pour mieux comprendre le problème, BINAREEZ peut vous fournir un petit outil qui récupère
        les informations utiles de votre ordinateur : modèle, stockage, mémoire, processeur, espace
        libre, logiciels au démarrage, etc. Aucune donnée personnelle sensible n’est collectée.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <span className="rounded-lg border border-amber-300 bg-white px-4 py-2 text-xs font-black text-amber-900">
          Télécharger l’outil Windows
        </span>
        <span className="rounded-lg border border-amber-300 bg-white px-4 py-2 text-xs font-black text-amber-900">
          Télécharger l’outil Mac
        </span>
      </div>
      <p className="mt-3 text-xs leading-5 text-amber-800">
        L’outil sera disponible après l’envoi de la demande. Il ne se lance jamais automatiquement :
        vous le téléchargez et l’exécutez vous-même.
      </p>
      <p className="sr-only">Appareil sélectionné : {device}</p>
    </div>
  );
}

function SummaryStep({ payload }: Readonly<{ payload: ContactRequestPayload }>) {
  return (
    <div>
      <h3 className="text-2xl font-black text-[#14213D]">Résumé de votre demande</h3>
      <dl className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-slate-50 px-5">
        <SummaryLine label="Appareil" value={payload.guidedData?.device} />
        <SummaryLine label="Problème" value={payload.guidedData?.issue} />
        <SummaryLine label="Urgence" value={payload.guidedData?.urgency} />
        <SummaryLine label="Intervention" value={formatIntervention(payload.intervention.type)} />
        {payload.intervention.address ? (
          <SummaryLine label="Adresse" value={payload.intervention.address} />
        ) : null}
        <SummaryLine label="Précisions" value={payload.guidedData?.extraDetails} />
        <SummaryLine label="Email" value={payload.contact.email} />
        <SummaryLine label="Téléphone" value={payload.contact.phone} />
        <SummaryLine
          label="Nom"
          value={[payload.contact.firstName, payload.contact.lastName].filter(Boolean).join(" ")}
        />
      </dl>
      <p className="mt-5 text-sm leading-6 text-slate-600">
        Si tout est bon, confirmez. Vous pourrez ensuite envoyer cette demande complète par
        WhatsApp, SMS ou email.
      </p>
    </div>
  );
}

function SummaryLine({ label, value }: Readonly<{ label: string; value?: string }>) {
  return (
    <div className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]">
      <dt className="text-sm font-black text-[#14213D]">{label}</dt>
      <dd className="text-sm leading-6 text-slate-600">{value || "Non renseigné"}</dd>
    </div>
  );
}

function FormHeader({
  description,
  eyebrow,
  title,
}: Readonly<{ description: string; eyebrow: string; title: string }>) {
  return (
    <div>
      <p className="text-xs font-black uppercase tracking-[0.18em] text-[#FCA311]">{eyebrow}</p>
      <h2 className="mt-3 text-2xl font-black text-[#14213D]">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
}

interface TextFieldProps {
  className?: string;
  label: string;
  name: string;
  onChange?: (value: string) => void;
  placeholder: string;
  required?: boolean;
  type?: string;
  value?: string;
}

function TextField({
  className = "",
  label,
  name,
  onChange,
  placeholder,
  required = false,
  type = "text",
  value,
}: Readonly<TextFieldProps>) {
  return (
    <label className={`block text-sm font-bold text-[#14213D] ${className}`}>
      {label}
      <input
        className={inputStyles}
        name={name}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
        placeholder={placeholder}
        required={required}
        type={type}
        value={value}
      />
    </label>
  );
}

function SendOptions({ payload }: Readonly<{ payload: ContactRequestPayload }>) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(buildContactMessage(payload));
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <div className="mb-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm leading-6 text-emerald-900">
      <p className="font-black">Votre demande est prête.</p>
      <p className="mt-1">
        Choisissez le canal d’envoi. WhatsApp est recommandé, mais rien ne s’ouvre tant que vous ne
        cliquez pas.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          className="inline-flex rounded-lg bg-emerald-600 px-4 py-2 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-emerald-700"
          onClick={() => submitContactRequest(payload, "whatsapp")}
          type="button"
        >
          Envoyer par WhatsApp
        </button>
        <button
          className="inline-flex rounded-lg bg-[#14213D] px-4 py-2 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-[#0B1428]"
          onClick={() => submitContactRequest(payload, "sms")}
          type="button"
        >
          Envoyer par SMS
        </button>
        <button
          className="inline-flex rounded-lg border border-emerald-300 bg-white px-4 py-2 text-sm font-black text-emerald-900 transition hover:-translate-y-0.5"
          onClick={copyRequest}
          type="button"
        >
          Copier ma demande
        </button>
      </div>
      {copyStatus === "copied" ? (
        <p className="mt-3 text-xs font-bold text-emerald-700">Demande copiée.</p>
      ) : null}
      {copyStatus === "error" ? (
        <p className="mt-3 text-xs font-bold text-red-700">
          Copie impossible automatiquement. Sélectionnez le message dans WhatsApp ou SMS si besoin.
        </p>
      ) : null}
    </div>
  );
}

function getCanContinue(step: number, data: GuidedState) {
  if (step === 0) {
    return Boolean(data.device);
  }

  if (step === 1) {
    return Boolean(data.issue);
  }

  if (step === 2) {
    return Boolean(data.urgency);
  }

  if (step === 3) {
    return data.interventionType !== "home" || Boolean(data.address.trim());
  }

  if (step === 4) {
    return Boolean(data.email.trim()) && Boolean(data.phone.trim());
  }

  return true;
}

function getFormValue(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function isComputer(device: string) {
  return device === "Ordinateur Windows" || device === "Mac";
}

function formatIntervention(type: InterventionType) {
  if (type === "remote") {
    return "À distance";
  }

  if (type === "home") {
    return "À domicile";
  }

  return "Je ne sais pas encore";
}
