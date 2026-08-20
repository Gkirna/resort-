/**
 * Pure WhatsApp deep-link builder (no data imports, safe in client bundles).
 * `number` is international format, digits only (e.g. 916361344708).
 */
export function whatsappUrl(number: string, message: string): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
