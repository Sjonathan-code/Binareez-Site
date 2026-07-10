import { siteIdentity } from "@/lib/site";

export type ContactMode = "guided" | "manual";
export type InterventionType = "remote" | "home" | "unknown";

export interface ContactRequestPayload {
  mode: ContactMode;
  contact: {
    email: string;
    phone: string;
    firstName?: string;
    lastName?: string;
  };
  intervention: {
    type: InterventionType;
    address?: string;
  };
  guidedData?: {
    device?: string;
    issue?: string;
    urgency?: string;
    extraDetails?: string;
  };
  manualMessage?: string;
  createdAt: string;
}

export type ContactChannel = "whatsapp" | "sms" | "email";

export function submitContactRequest(payload: ContactRequestPayload, channel: ContactChannel) {
  window.location.href = getContactRequestUrl(payload, channel);
}

export function getContactRequestUrl(payload: ContactRequestPayload, channel: ContactChannel) {
  const message = buildContactMessage(payload);

  if (channel === "whatsapp") {
    return `https://wa.me/${siteIdentity.contactPhoneInternational}?text=${encodeURIComponent(message)}`;
  }

  if (channel === "sms") {
    return `sms:${siteIdentity.contactPhone}?body=${encodeURIComponent(message)}`;
  }

  const subject = `[BINAREEZ] Demande ${payload.mode === "guided" ? "guidée" : "manuelle"} — ${payload.contact.email}`;
  return `mailto:${siteIdentity.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

export function buildContactMessage(payload: ContactRequestPayload) {
  const body = [
    "Bonjour BINAREEZ,",
    "",
    "Voici ma demande :",
    "",
    formatContactPayload(payload),
    "",
    "Données structurées :",
    JSON.stringify(payload, null, 2),
  ].join("\n");

  return body;
}

function formatContactPayload(payload: ContactRequestPayload) {
  const lines = [
    `Type de parcours : ${payload.mode === "guided" ? "Parcours guidé" : "Demande manuelle"}`,
    `Email : ${payload.contact.email}`,
    `Téléphone : ${payload.contact.phone}`,
    `Nom : ${[payload.contact.firstName, payload.contact.lastName].filter(Boolean).join(" ") || "Non renseigné"}`,
    `Intervention : ${formatIntervention(payload.intervention.type)}`,
  ];

  if (payload.intervention.address) {
    lines.push(`Adresse : ${payload.intervention.address}`);
  }

  if (payload.guidedData) {
    lines.push(
      `Appareil : ${payload.guidedData.device || "Non renseigné"}`,
      `Problème : ${payload.guidedData.issue || "Non renseigné"}`,
      `Urgence : ${payload.guidedData.urgency || "Non renseigné"}`,
      `Précisions : ${payload.guidedData.extraDetails || "Aucune précision ajoutée"}`,
    );
  }

  if (payload.manualMessage) {
    lines.push("", "Message :", payload.manualMessage);
  }

  return lines.join("\n");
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
