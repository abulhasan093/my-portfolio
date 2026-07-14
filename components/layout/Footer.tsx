import Link from "next/link";
import { Linkedin, Mail, MessageCircle } from "lucide-react";
import { profile, navLinks } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="dot-grid border-t border-white/10 bg-navy text-white">
      <div className="mx-auto max-w-content px-5 py-14 md:px-8">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div>
            <p className="font-display text-xl font-bold">
              Abul Hasan<span className="text-sky">.</span>
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/60">
              Mechanical Engineering graduate — CFD, engineering design and
              research.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
              {navLinks.slice(0, 9).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 transition-colors hover:text-sky"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex gap-3">
            <a
              href={profile.contact.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-white/15 p-2.5 text-white/70 transition hover:border-sky hover:text-sky"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={profile.contact.email.href}
              aria-label="Email"
              className="rounded-full border border-white/15 p-2.5 text-white/70 transition hover:border-sky hover:text-sky"
            >
              <Mail size={18} />
            </a>
            <a
              href={profile.contact.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="rounded-full border border-white/15 p-2.5 text-white/70 transition hover:border-sky hover:text-sky"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center font-mono text-xs tracking-wider text-white/40">
          © {new Date().getFullYear()} Abul Hasan · Mechanical Engineering ·
          CUET
        </div>
      </div>
    </footer>
  );
}
