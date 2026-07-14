"use client";

import { useState } from "react";
import Image from "next/image";
import { HeartHandshake } from "lucide-react";
import { outreach } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Lightbox from "@/components/ui/Lightbox";

export default function Outreach() {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <section id="outreach" className="bg-canvas py-24 md:py-32">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeading
          eyebrow="Community"
          title="Outreach & volunteering"
        />

        <Reveal>
          <ul className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
            {outreach.points.map((point) => (
              <li
                key={point}
                className="flex gap-4 rounded-xl border border-line bg-white p-5 shadow-card"
              >
                <span className="mt-0.5 shrink-0 rounded-lg bg-sky/15 p-2 text-steel">
                  <HeartHandshake size={17} aria-hidden />
                </span>
                <p className="text-sm leading-relaxed text-ink/90">{point}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Photo grid — outreach-3 is panoramic and spans full width */}
        <Reveal className="mt-10" delay={0.1}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {outreach.photos.slice(0, 2).map((photo, i) => (
              <button
                key={photo.src}
                onClick={() => setIndex(i)}
                className="group overflow-hidden rounded-lg shadow-card transition-shadow hover:shadow-lift"
                aria-label={`Enlarge: ${photo.alt}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </button>
            ))}
            <button
              onClick={() => setIndex(3)}
              className="group overflow-hidden rounded-lg shadow-card transition-shadow hover:shadow-lift"
              aria-label={`Enlarge: ${outreach.photos[3].alt}`}
            >
              <Image
                src={outreach.photos[3].src}
                alt={outreach.photos[3].alt}
                width={outreach.photos[3].width}
                height={outreach.photos[3].height}
                loading="lazy"
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </button>
            <button
              onClick={() => setIndex(2)}
              className="group overflow-hidden rounded-lg shadow-card transition-shadow hover:shadow-lift sm:col-span-3"
              aria-label={`Enlarge: ${outreach.photos[2].alt}`}
            >
              <Image
                src={outreach.photos[2].src}
                alt={outreach.photos[2].alt}
                width={outreach.photos[2].width}
                height={outreach.photos[2].height}
                loading="lazy"
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] md:h-72"
              />
            </button>
          </div>
        </Reveal>
      </div>

      <Lightbox
        photos={outreach.photos}
        index={index}
        onClose={() => setIndex(null)}
        onNavigate={setIndex}
      />
    </section>
  );
}
