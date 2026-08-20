import { Mail, Phone } from "lucide-react";

import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resortData } from "@/data/resortData";
import { mailtoHref, telHref } from "@/lib/links";

/**
 * Enquiry section. Server component: reads resortData here and hands only the
 * copy, options, WhatsApp number and email to the client form as props.
 */
export function Enquiry() {
  const { enquiry, rooms, contact } = resortData;
  const interests = [
    ...rooms.items.map((room) => room.name),
    ...enquiry.extraInterests,
  ];

  return (
    <section
      id="enquire"
      aria-labelledby="enquire-heading"
      className="section-y bg-forest-900 text-cream-50"
    >
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            id="enquire-heading"
            onDark
            eyebrow={enquiry.eyebrow}
            title={enquiry.heading}
            description={enquiry.description}
          />
          <ul role="list" className="mt-8 space-y-3 text-sm text-sand-200">
            <li className="flex items-center gap-3">
              <Phone
                className="h-4 w-4 shrink-0 text-gold-400"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <a
                href={telHref(contact.phone.e164)}
                className="inline-flex min-h-11 items-center transition-colors hover:text-gold-300"
              >
                {contact.phone.display}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail
                className="h-4 w-4 shrink-0 text-gold-400"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <a
                href={mailtoHref(contact.email)}
                className="inline-flex min-h-11 min-w-0 items-center break-all transition-colors hover:text-gold-300"
              >
                {contact.email}
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <EnquiryForm
            config={enquiry}
            interests={interests}
            whatsappNumber={contact.whatsapp.number}
            email={contact.email}
          />
        </Reveal>
      </div>
    </section>
  );
}
