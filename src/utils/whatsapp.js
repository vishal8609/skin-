import { clinic } from "../data/clinic";

export const DIRECT_WHATSAPP_MESSAGE =
  "Hello Skin Aesthetics Clinic, I would like to book an appointment with Dr. Gauri Khandagale. Please let me know the available appointment slots. Thank you.";

export function buildWhatsAppUrl(message = DIRECT_WHATSAPP_MESSAGE) {
  const digits = String(clinic.whatsapp || "").replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const whatsappLink = buildWhatsAppUrl(DIRECT_WHATSAPP_MESSAGE);
