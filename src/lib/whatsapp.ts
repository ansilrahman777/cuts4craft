import { site } from "./site";

export type WhatsAppRegion = (typeof site.whatsapp)[number]["label"];

export function whatsappLink(message: string, region: WhatsAppRegion = "India") {
  const entry = site.whatsapp.find((w) => w.label === region) ?? site.whatsapp[0];
  return `https://wa.me/${entry.number}?text=${encodeURIComponent(message)}`;
}

export const pricingMessage = (subject?: string) =>
  subject
    ? `Hi Cuts 4 Craft! I'd like pricing for the "${subject}" invitation.`
    : "Hi Cuts 4 Craft! I'd like to know the pricing for an invitation.";
