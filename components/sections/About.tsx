import Image from "next/image";
import { GraduationCap, Target, Languages as LanguagesIcon, Compass } from "lucide-react";
import { about } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function About() {
  return (
    <section id="about" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeading eyebrow="About" title="About me" />

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          {/* Bio */}
          <Reveal>
            <div className="space-y-5 leading-relaxed text-ink/90">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-10 overflow-hidden rounded-xl shadow-card">
              <Image
                src={about.photo.src}
                alt={about.photo.alt}
                width={about.photo.width}
                height={about.photo.height}
                loading="lazy"
                className="h-auto w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </Reveal>

          {/* Facts sidebar */}
          <Reveal delay={0.15}>
            <div className="space-y-6">
              <div className="flex gap-5 rounded-xl border border-line bg-canvas p-6">
                <div className="mx-auto hidden w-28 shrink-0 overflow-hidden rounded-lg sm:block">
                  <Image
                    src={about.portrait.src}
                    alt={about.portrait.alt}
                    width={about.portrait.width}
                    height={about.portrait.height}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-steel">
                    <GraduationCap size={15} aria-hidden /> Education
                  </p>
                  <p className="mt-2 font-display font-bold text-navy">
                    {about.education.degree}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {about.education.institution}
                  </p>
                  <p className="mt-1 font-mono text-xs text-steel">
                    Graduation · {about.education.graduationYear}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-line bg-canvas p-6">
                <p className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-steel">
                  <Compass size={15} aria-hidden /> Research & professional interests
                </p>
                <ul className="mt-3 space-y-2">
                  {about.interests.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky"
                        aria-hidden
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-line bg-canvas p-6">
                <p className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-steel">
                  <LanguagesIcon size={15} aria-hidden /> Languages
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {about.languages.map((lang) => (
                    <li key={lang.name} className="flex items-baseline justify-between gap-4">
                      <span className="font-medium text-navy">{lang.name}</span>
                      <span className="text-muted">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Career objective — full-width navy pull-quote band */}
        <Reveal className="mt-16">
          <figure className="dot-grid relative overflow-hidden rounded-2xl bg-navy px-7 py-10 md:px-12 md:py-12">
            <Target size={22} className="text-sky" aria-hidden />
            <figcaption className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-sky">
              Career objective
            </figcaption>
            <blockquote className="mt-4 max-w-4xl font-display text-lg font-medium leading-relaxed text-white/90 md:text-xl">
              {about.careerObjective}
            </blockquote>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
