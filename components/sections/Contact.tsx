import { Linkedin, Mail, MessageCircle, MapPin, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const methods = [
  {
    icon: Mail,
    label: "Email",
    value: profile.contact.email.label,
    href: profile.contact.email.href,
    cta: "Write an email",
    external: false,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: profile.contact.linkedin.label,
    href: profile.contact.linkedin.href,
    cta: "View profile",
    external: true,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: profile.contact.whatsapp.label,
    href: profile.contact.whatsapp.href,
    cta: "Send a message",
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="dot-grid bg-navy py-24 md:py-32">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeading
          eyebrow="Get in touch"
          title="Contact"
          description="Open to engineering roles, research collaboration and graduate opportunities. The fastest way to reach me is email or LinkedIn."
          align="center"
          dark
        />

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">
          {methods.map((method, i) => {
            const Icon = method.icon;
            return (
              <Reveal key={method.label} delay={i * 0.08}>
                <a
                  href={method.href}
                  {...(method.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex h-full flex-col rounded-xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky/60 hover:bg-white/10"
                >
                  <span className="inline-flex self-start rounded-lg bg-sky/15 p-3 text-sky">
                    <Icon size={20} aria-hidden />
                  </span>
                  <p className="mt-4 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-white/50">
                    {method.label}
                  </p>
                  <p className="mt-1.5 break-all text-sm font-medium text-white">
                    {method.value}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky">
                    {method.cta}
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </p>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12" delay={0.2}>
          <p className="flex items-center justify-center gap-2 text-sm text-white/50">
            <MapPin size={15} className="text-sky" aria-hidden />
            {profile.location}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
