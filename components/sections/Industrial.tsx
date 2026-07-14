"use client";

import { useState } from "react";
import Image from "next/image";
import { Factory, Building2, Wrench, GraduationCap } from "lucide-react";
import { industrial } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Lightbox from "@/components/ui/Lightbox";

export default function Industrial() {
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);

  return (
    <section id="experience" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeading
          eyebrow="Industry"
          title="Industrial experience & visits"
          description="Hands-on exposure to manufacturing, power generation and automotive industries."
        />

        {/* Internship — featured card */}
        <Reveal>
          <article className="overflow-hidden rounded-2xl border border-line shadow-card">
            <div className="dot-grid flex flex-wrap items-center justify-between gap-3 bg-navy px-7 py-5 md:px-9">
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-white/10 p-2.5 text-sky">
                  <Factory size={20} aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {industrial.internship.company}
                  </h3>
                  <p className="text-sm text-white/60">Textile manufacturing</p>
                </div>
              </div>
              <span className="rounded-full bg-sky px-4 py-1.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em] text-navy">
                {industrial.internship.role}
              </span>
            </div>
            <ul className="space-y-3 bg-white px-7 py-6 md:px-9">
              {industrial.internship.points.map((point) => (
                <li key={point} className="flex gap-3 leading-relaxed text-ink/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        {/* Industrial visits */}
        <Reveal className="mt-14">
          <h3 className="flex items-center gap-2.5 font-display text-xl font-bold text-navy">
            <Building2 size={19} className="text-steel" aria-hidden />
            Industrial visits
          </h3>
        </Reveal>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {industrial.visits.map((visit, i) => (
            <Reveal key={visit.name} delay={i * 0.08}>
              <article className="group h-full rounded-xl border border-line bg-canvas p-6 transition-all duration-300 hover:-translate-y-1 hover:border-steel/40 hover:shadow-lift">
                <h4 className="font-display font-bold leading-snug text-navy">
                  {visit.name}
                </h4>
                <div className="mt-3 h-px w-10 bg-sky transition-all duration-300 group-hover:w-16" aria-hidden />
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {visit.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Workshops + photos */}
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <Reveal>
            <h3 className="flex items-center gap-2.5 font-display text-xl font-bold text-navy">
              <Wrench size={19} className="text-steel" aria-hidden />
              Workshops & technical training
            </h3>
            <ul className="mt-6 space-y-4">
              {industrial.workshops.map((w) => (
                <li
                  key={w.name}
                  className="flex gap-4 rounded-xl border border-line bg-white p-5 shadow-card"
                >
                  <span className="mt-0.5 rounded-lg bg-steel/10 p-2 text-steel">
                    <GraduationCap size={17} aria-hidden />
                  </span>
                  <div>
                    <p className="font-semibold text-navy">{w.name}</p>
                    <p className="mt-1 text-sm text-muted">{w.organizer}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="grid grid-cols-3 gap-4">
              {industrial.photos.map((photo, i) => (
                <button
                  key={photo.src}
                  onClick={() => setPhotoIndex(i)}
                  className="group overflow-hidden rounded-lg shadow-card transition-shadow hover:shadow-lift"
                  aria-label={`Enlarge: ${photo.alt}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-[1.05] md:h-72"
                  />
                </button>
              ))}
            </div>
            <p className="mt-3 text-center font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">
              Workshops, training & industrial visits
            </p>
          </Reveal>
        </div>
      </div>

      <Lightbox
        photos={industrial.photos}
        index={photoIndex}
        onClose={() => setPhotoIndex(null)}
        onNavigate={setPhotoIndex}
      />
    </section>
  );
}
