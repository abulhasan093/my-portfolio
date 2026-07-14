"use client";

import { useState } from "react";
import Image from "next/image";
import { FlaskConical, Presentation, FileText } from "lucide-react";
import { research } from "@/data/portfolio";
import type { Photo } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Lightbox from "@/components/ui/Lightbox";

function PhotoPair({
  photos,
  onOpen,
}: {
  photos: Photo[];
  onOpen: (index: number) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {photos.map((photo, i) => (
        <button
          key={photo.src}
          onClick={() => onOpen(i)}
          className="group overflow-hidden rounded-lg border border-line bg-white shadow-card transition-shadow hover:shadow-lift"
          aria-label={`Enlarge: ${photo.alt}`}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] md:h-64"
          />
        </button>
      ))}
    </div>
  );
}

export default function Research() {
  const [thesisIndex, setThesisIndex] = useState<number | null>(null);
  const [confIndex, setConfIndex] = useState<number | null>(null);

  return (
    <section id="research" className="bg-canvas py-24 md:py-32">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeading
          eyebrow="Research & Presentations"
          title="Research"
          description="Undergraduate research and conference work in computational fluid dynamics."
        />

        <div className="space-y-10">
          {/* Thesis */}
          <Reveal>
            <article className="grid overflow-hidden rounded-2xl border border-line bg-white shadow-card lg:grid-cols-[1fr_1.1fr]">
              <div className="border-b border-line bg-canvas/60 p-6 lg:border-b-0 lg:border-r lg:p-8">
                <PhotoPair photos={research.thesis.photos} onOpen={setThesisIndex} />
                <p className="mt-3 text-center font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                  Left: Thesis defense presentation | Right: With my supervisor Prof. Dr. Prasanjit Das
                </p>
              </div>
              <div className="flex flex-col justify-center p-7 lg:p-10">
                <p className="inline-flex items-center gap-2 self-start rounded-full bg-steel/10 px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-steel">
                  <FlaskConical size={13} aria-hidden />
                  {research.thesis.badge}
                </p>
                <h3 className="mt-4 font-display text-xl font-bold leading-snug text-navy md:text-2xl">
                  {research.thesis.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {research.thesis.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-relaxed text-ink/85">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky" aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>

          {/* Conference */}
          <Reveal>
            <article className="grid overflow-hidden rounded-2xl border border-line bg-white shadow-card lg:grid-cols-[1.1fr_1fr]">
              <div className="order-2 flex flex-col justify-center p-7 lg:order-1 lg:p-10">
                <p className="inline-flex items-center gap-2 self-start rounded-full bg-navy px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-sky">
                  <Presentation size={13} aria-hidden />
                  {research.conference.badge}
                </p>
                <h3 className="mt-4 font-display text-xl font-bold leading-snug text-navy md:text-2xl">
                  {research.conference.title}
                </h3>
                <p className="mt-5 leading-relaxed text-ink/85">
                  Presented at the {research.conference.venue}.
                </p>
                <p className="mt-4 inline-flex items-center gap-2 self-start rounded-md border border-line bg-canvas px-3 py-1.5 font-mono text-xs text-steel">
                  <FileText size={13} aria-hidden />
                  PAPER ID · {research.conference.paperId}
                </p>
              </div>
              <div className="order-1 border-b border-line bg-canvas/60 p-6 lg:order-2 lg:border-b-0 lg:border-l lg:p-8">
                <PhotoPair photos={research.conference.photos} onOpen={setConfIndex} />
                <p className="mt-3 text-center font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                  ICMERE conference presentation Day
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>

      <Lightbox
        photos={research.thesis.photos}
        index={thesisIndex}
        onClose={() => setThesisIndex(null)}
        onNavigate={setThesisIndex}
      />
      <Lightbox
        photos={research.conference.photos}
        index={confIndex}
        onClose={() => setConfIndex(null)}
        onNavigate={setConfIndex}
      />
    </section>
  );
}
