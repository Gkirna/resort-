/**
 * Helpers for building contact / map links.
 * Keep URL construction here so components never hand-roll it.
 */

export function telHref(e164: string): string {
  return `tel:${e164}`;
}

export function mailtoHref(email: string): string {
  return `mailto:${email}`;
}

/** Opens Google Maps search for the address. No API key required. */
export function googleMapsSearchUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

/** Opens Google Maps directions to the address. No API key required. */
export function googleMapsDirectionsUrl(address: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
}

/** Classic keyless Google Maps embed. Swap for a Place/embed URL later if preferred. */
export function googleMapsEmbedUrl(address: string): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
