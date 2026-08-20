import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { MapEmbed } from "@/components/MapEmbed";
import { Button } from "@/components/ui/Button";
import { IconCircle } from "@/components/ui/IconCircle";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resortData } from "@/data/resortData";
import { cn } from "@/lib/cn";
import { mailtoHref, telHref } from "@/lib/links";

const mapFrameClass =
  "aspect-[4/3] overflow-hidden rounded-2xl border border-stone-200/70 shadow-soft lg:col-span-3 lg:aspect-auto lg:min-h-[26rem]";

const contactLinkClass =
  "mt-1 inline-flex min-h-11 max-w-full items-center font-medium text-charcoal transition-colors duration-200 hover:text-forest-700";

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <li className="flex items-start gap-4">
      <IconCircle>{icon}</IconCircle>
      <div className="min-w-0 flex-1">
        <span className="eyebrow block text-[0.65rem] text-gold-700">
          {label}
        </span>
        {children}
      </div>
    </li>
  );
}

export function Location() {
  const { locationSection, contact, location, name } = resortData;
  const { address, phone, email } = contact;

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="section-y bg-cream-100"
    >
      <div className="container-x">
        <SectionHeading
          id="location-heading"
          eyebrow={locationSection.eyebrow}
          title={locationSection.heading}
          description={locationSection.description}
        />

        <Reveal className="mt-12 grid gap-8 lg:grid-cols-5 lg:items-stretch lg:gap-12">
          <div className="flex flex-col rounded-2xl border border-stone-200/70 bg-cream-50 p-7 shadow-soft sm:p-8 lg:col-span-2">
            <ul role="list" className="flex-1 space-y-6">
              <InfoRow
                icon={
                  <MapPin
                    className="h-6 w-6"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                }
                label="Address"
              >
                <address className="mt-1 leading-relaxed not-italic">
                  {address.lines.map((line, index) => (
                    <span
                      key={line}
                      className={cn(
                        "block",
                        index === 0
                          ? "font-semibold text-charcoal"
                          : "text-stone-600",
                      )}
                    >
                      {line}
                    </span>
                  ))}
                </address>
              </InfoRow>

              <InfoRow
                icon={
                  <Phone
                    className="h-6 w-6"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                }
                label="Phone"
              >
                <a href={telHref(phone.e164)} className={contactLinkClass}>
                  {phone.display}
                </a>
              </InfoRow>

              <InfoRow
                icon={
                  <Mail
                    className="h-6 w-6"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                }
                label="Email"
              >
                <a
                  href={mailtoHref(email)}
                  className={cn(contactLinkClass, "break-all")}
                >
                  {email}
                </a>
              </InfoRow>
            </ul>

            <Button
              href={location.directionsUrl}
              external
              variant="primary"
              className="mt-8 w-full sm:w-auto"
            >
              <Navigation
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              {locationSection.directionsLabel}
            </Button>
          </div>

          {location.embedUrl !== null ? (
            <MapEmbed
              src={location.embedUrl}
              title={`Map showing the location of ${name}`}
              heading={name}
              caption={address.full}
              loadLabel={locationSection.loadMapLabel}
              className={mapFrameClass}
            />
          ) : (
            <div
              className={cn(
                mapFrameClass,
                "flex flex-col items-center justify-center gap-5 bg-sand-100 p-8 text-center",
              )}
            >
              <span className="grid h-16 w-16 place-items-center rounded-full border border-gold-400/50 bg-cream-50 text-forest-700">
                <MapPin
                  className="h-8 w-8"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>
              <div className="min-w-0">
                <p className="font-display text-2xl text-charcoal">{name}</p>
                <p className="mx-auto mt-2 max-w-sm text-stone-600">
                  {address.full}
                </p>
              </div>
              <Button href={location.mapsUrl} external variant="secondary">
                {locationSection.openMapsLabel}
              </Button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
