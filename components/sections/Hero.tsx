"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin, ArrowRight, Linkedin, Mail, MessageCircle } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Hero() {
  const reduce = false;

  const fadeUp = (delay: number) => ({
    initial: reduce ? undefined : { opacity: 0, y: 24 },
    animate: reduce ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
  });

  return (
    <section
      id="home"
      className="dot-grid relative flex min-h-screen items-center bg-navy pt-16"
    >
      {/* Soft radial glow behind content */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(59,100,145,0.35),transparent_60%)]"
      />

      <div className="relative mx-auto grid w-full max-w-content items-center gap-14 px-5 py-20 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Text column */}
        <div>
          <motion.p
            {...fadeUp(0.05)}
            className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-sky"
          >
            <span className="h-px w-10 bg-sky/60" aria-hidden />
            Mechanical Engineer · CUET
          </motion.p>

          <motion.h1
            {...fadeUp(0.15)}
            className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            {...fadeUp(0.25)}
            className="mt-3 font-display text-lg font-semibold text-sky md:text-xl"
          >
            {profile.title}
          </motion.p>

          <motion.p
            {...fadeUp(0.35)}
            className="mt-6 max-w-xl leading-relaxed text-white/80"
          >
            {profile.intro}
          </motion.p>

          <motion.p
            {...fadeUp(0.42)}
            className="mt-6 flex items-center gap-2 text-sm text-white/60"
          >
            <MapPin size={15} className="text-sky" aria-hidden />
            {profile.location}
          </motion.p>

          <motion.div {...fadeUp(0.5)} className="mt-9 flex flex-wrap gap-4">
            
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-sky hover:text-sky"
            >
              Contact me
            </Link>
          </motion.div>

          <motion.div {...fadeUp(0.58)} className="mt-9 flex gap-3">
            <a
              href={profile.contact.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-white/15 p-2.5 text-white/70 transition hover:border-sky hover:text-sky"
            >
              <Linkedin size={17} />
            </a>
            <a
              href={profile.contact.email.href}
              aria-label="Email"
              className="rounded-full border border-white/15 p-2.5 text-white/70 transition hover:border-sky hover:text-sky"
            >
              <Mail size={17} />
            </a>
            <a
              href={profile.contact.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="rounded-full border border-white/15 p-2.5 text-white/70 transition hover:border-sky hover:text-sky"
            >
              <MessageCircle size={17} />
            </a>
          </motion.div>
        </div>

        {/* Portrait column — framed like a technical drawing */}
        <motion.div
          initial={reduce ? undefined : { opacity: 0, scale: 0.96 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mx-auto w-full max-w-[340px] lg:max-w-[380px]"
        >
          <div className="relative">
  {/* ছবির মূল কন্টেইনার */}
  <div className="relative overflow-hidden rounded-xl shadow-lift">
    <Image
      src={profile.heroPortrait.src}
      alt={profile.heroPortrait.alt}
      width={profile.heroPortrait.width}
      height={profile.heroPortrait.height}
      priority
      className="h-auto w-full object-cover"
    />
    
    {/* ফ্রেমের নীল বর্ডার - এখন এটা ছবির ভেতরেই রিলেティブলি থাকবে */}
    <div
      aria-hidden
      className="absolute -right-4 -top-4 bottom-4 left-4 -z-10 rounded-xl border border-sky/40"
    />
    {/* কোণার দাগগুলো */}
    <span aria-hidden className="absolute -left-2 -top-2 h-4 w-4 border-l-2 border-t-2 border-sky" />
    <span aria-hidden className="absolute -bottom-2 -left-2 h-4 w-4 border-b-2 border-l-2 border-sky" />
  </div>

  {/* টেক্সটটি এখন একদম ছবির জাস্ট নিচেই সুন্দরভাবে বসবে */}
  <p className="mt-4 text-center font-mono text-[0.68rem] uppercase tracking-[0.28em] text-white/45">
    RECEIVING MEMENTO FROM HEAD OF THE DEPARTMENT, ME, CUET
  </p>
</div>
        </motion.div>
      </div>
    </section>
  );
}
