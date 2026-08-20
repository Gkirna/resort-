import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Server wrapper: builds the WhatsApp link from resortData here so the content
 * file never reaches the client bundle, then hands it to the client button.
 */
export function FloatingWhatsApp() {
  return (
    <FloatingWhatsAppButton
      href={buildWhatsAppUrl()}
      label="Chat with us on WhatsApp"
      tooltip="Chat on WhatsApp"
    />
  );
}
