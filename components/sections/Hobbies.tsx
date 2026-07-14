"use client";

import { useState } from "react";
import Image from "next/image";
import { Trophy, Plane, BookOpen } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { hobbies } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Lightbox from "@/components/ui/Lightbox";

const iconMap: Record<string, LucideIcon> = { Trophy, Plane, BookOpen };

export default function Hobbies() {
  const [active, setActive] = useState<{ hobby: number; photo: number } | null>(
    null
  );

  return (
    <section id="hobbies" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeading
          eyebrow="Beyond engineering"
          title="Hobbies & interests"
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {hobbies.map((hobby, hi) => {
            const Icon = iconMap[hobby.icon] ?? BookOpen;
            return (
              <Reveal key={hobby.name} delay={hi * 0.08}>
                <article className="flex h-full flex-col rounded-xl border border-line bg-canvas p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <div className="flex items-center gap-3">
                    <span className="rounded-lg bg-navy p-2.5 text-sky">
                      <Icon size={19} aria-hidden />
                    </span>
                    <h3 className="font-display text-lg font-bold text-navy">
                      {hobby.name}
                    </h3>
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                    {hobby.description}
                  </p>

                  {hobby.photos.length > 0 && (
                    <div
                      className={`mt-5 grid gap-2.5 ${
                        hobby.photos.length === 3 ? "grid-cols-3" : "grid-cols-2"
                      }`}
                    >
                      {hobby.photos.map((photo, pi) => (
                        <button
                          key={photo.src}
                          onClick={() => setActive({ hobby: hi, photo: pi })}
                          className="group overflow-hidden rounded-md shadow-card"
                          aria-label={`Enlarge: ${photo.alt}`}
                        >
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            width={photo.width}
                            height={photo.height}
                            loading="lazy"
                            className="h-24 w-full object-cover transition-transform duration-500 group-hover:scale-[1.06] md:h-28"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {active !== null && (
        <Lightbox
          photos={hobbies[active.hobby].photos}
          index={active.photo}
          onClose={() => setActive(null)}
          onNavigate={(photo) => setActive({ hobby: active.hobby, photo })}
        />
      )}
    </section>
  );
}
