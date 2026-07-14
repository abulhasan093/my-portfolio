"use client";

import { useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { certificates } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Lightbox from "@/components/ui/Lightbox";

export default function Certificates() {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <section id="certificates" className="bg-canvas py-24 md:py-32">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Certificates"
          description={certificates.intro}
          align="center"
        />

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
          {certificates.items.map((cert, i) => (
            <Reveal key={cert.src} delay={(i % 3) * 0.07}>
              <button
                onClick={() => setIndex(i)}
                className="group relative block w-full overflow-hidden rounded-lg border border-line bg-white p-3 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift md:p-4"
                aria-label={`View certificate ${i + 1}`}
              >
                <div className="flex h-40 items-center justify-center overflow-hidden rounded md:h-52">
                  {/* object-contain: certificates are documents — never crop them */}
                  <Image
                    src={cert.src}
                    alt={`Certificate ${i + 1}`}
                    width={cert.width}
                    height={cert.height}
                    loading="lazy"
                    className="max-h-full w-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <span
                  className="absolute inset-0 flex items-center justify-center bg-navy/0 opacity-0 transition-all duration-300 group-hover:bg-navy/40 group-hover:opacity-100"
                  aria-hidden
                >
                  <span className="rounded-full bg-white/90 p-3 text-navy">
                    <ZoomIn size={18} />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        photos={certificates.items}
        index={index}
        onClose={() => setIndex(null)}
        onNavigate={setIndex}
      />
    </section>
  );
}
