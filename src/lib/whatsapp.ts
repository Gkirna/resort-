import { resortData } from "@/data/resortData";
import { whatsappUrl } from "@/lib/whatsappUrl";

/**
 * Single source of truth for WhatsApp deep links used by server components.
 *
 * Number format: international, digits only, no "+" and no spaces
 * (e.g. 916361344708). The number itself lives in resortData.
 * Client components should use `whatsappUrl()` from "@/lib/whatsappUrl" with
 * the number passed in as a prop, so the content file stays out of the bundle.
 */
export function buildWhatsAppUrl(
  message: string = resortData.whatsapp.defaultMessage,
  number: string = resortData.contact.whatsapp.number,
): string {
  return whatsappUrl(number, message);
}

/** Attributes to spread onto an <a> that should open WhatsApp in a new tab. */
export function whatsappLinkProps(message?: string) {
  return {
    href: buildWhatsAppUrl(message),
    target: "_blank",
    rel: "noopener noreferrer",
  } as const;
}
