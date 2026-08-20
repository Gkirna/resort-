import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/Button";
import { IconCircle } from "@/components/ui/IconCircle";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { resortData } from "@/data/resortData";
import { cn } from "@/lib/cn";
import { mailtoHref, telHref } from "@/lib/links";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface ContactCard {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  external: boolean;
  valueClassName?: string;
}

export function Contact() {
  const { contactSection, contact, location } = resortData;
  const { phone, email, address } = contact;

  const cards: ContactCard[] = [
    {
      icon: <Phone className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />,
      label: "Call Us",
      value: phone.display,
      href: telHref(phone.e164),
      external: false,
    },
    {
      icon: <WhatsAppIcon className="h-6 w-6" />,
      label: "WhatsApp Us",
      value: contact.whatsapp.display,
      href: buildWhatsAppUrl(resortData.whatsapp.defaultMessage),
      external: true,
    },
    {
      icon: <Mail className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />,
      label: "Email Us",
      value: email,
      href: mailtoHref(email),
      external: false,
      valueClassName: "break-words [overflow-wrap:anywhere]",
    },
    {
      icon: <MapPin className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />,
      label: "Address",
      value: address.full,
      href: location.mapsUrl,
      external: true,
      valueClassName: "text-sm leading-relaxed",
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-y bg-cream-50"
    >
      <div className="container-x">
        <SectionHeading
          id="contact-heading"
          align="center"
          eyebrow={contactSection.eyebrow}
          title={contactSection.heading}
          description={contactSection.description}
        />

        <ul
          role="list"
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {cards.map((card, index) => (
            <Reveal
              key={card.label}
              as="li"
              delay={index * 80}
              className="min-w-0"
            >
              <a
                href={card.href}
                {...(card.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : null)}
                className="group relative flex h-full min-h-[11rem] flex-col items-start gap-4 rounded-2xl border border-stone-200/70 bg-cream-50 p-6 shadow-soft transition duration-300 hover:shadow-lift motion-safe:hover:-translate-y-1"
              >
                <ArrowUpRight
                  className="absolute top-5 right-5 h-4 w-4 text-stone-400 transition-colors duration-200 group-hover:text-forest-700"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <IconCircle className="transition-colors duration-300 group-hover:border-gold-400">
                  {card.icon}
                </IconCircle>
                <span className="mt-auto flex w-full min-w-0 flex-col">
                  <span className="eyebrow text-[0.65rem] text-gold-700">
                    {card.label}
                  </span>
                  <span
                    className={cn(
                      "mt-1.5 font-medium text-charcoal transition-colors duration-200 group-hover:text-forest-700",
                      card.valueClassName,
                    )}
                  >
                    {card.value}
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </ul>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            href={buildWhatsAppUrl(contactSection.whatsappCta.whatsappMessage)}
            external
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {contactSection.whatsappCta.label}
          </Button>
          <Button
            href={telHref(phone.e164)}
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
          >
            <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            {contactSection.callCtaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
