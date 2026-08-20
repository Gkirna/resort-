import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resortData } from "@/data/resortData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Room } from "@/types/resort";

export function Rooms() {
  const { rooms } = resortData;

  return (
    <section
      id="stay"
      aria-labelledby="stay-heading"
      className="section-y bg-cream-100"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="stay-heading"
            eyebrow={rooms.eyebrow}
            title={rooms.heading}
            description={rooms.description}
          />
        </Reveal>

        <ul
          role="list"
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-16 lg:grid-cols-3"
        >
          {rooms.items.map((room, index) => (
            <Reveal key={room.id} as="li" delay={index * 100} className="flex">
              <RoomCard room={room} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function RoomCard({ room }: { room: Room }) {
  return (
    <article className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-stone-200/70 bg-cream-50 shadow-soft transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={room.image.src}
          alt={room.image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out-expo motion-safe:group-hover:scale-[1.04]"
        />
        {room.badge ? (
          <span className="eyebrow absolute top-4 left-4 rounded-full bg-gold-400 px-3 py-1.5 text-[0.65rem] text-forest-900">
            {room.badge}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7 lg:p-6 xl:p-7">
        <h3 className="font-display text-2xl text-charcoal sm:text-[1.7rem]">
          {room.name}
        </h3>
        <p className="mt-2 leading-relaxed text-stone-600">
          {room.description}
        </p>

        <ul
          role="list"
          className="mt-5 mb-6 grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1 xl:grid-cols-2"
        >
          {room.details.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-2 text-sm text-stone-700"
            >
              <Icon
                className="h-4 w-4 shrink-0 text-forest-600"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span className="min-w-0">{label}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-stone-200/70 pt-6">
          <div className="min-w-0">
            <span className="eyebrow text-[0.65rem] text-gold-700">Price</span>
            <span className="mt-1 block font-display text-xl text-charcoal">
              {room.price}
            </span>
          </div>
          <Button
            href={buildWhatsAppUrl(room.whatsappMessage)}
            external
            size="sm"
            variant="primary"
          >
            {room.ctaLabel}
          </Button>
        </div>
      </div>
    </article>
  );
}
