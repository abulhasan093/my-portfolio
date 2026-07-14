import { MonitorCog, Code2, FileSpreadsheet, Cog } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { skills } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const iconMap: Record<string, LucideIcon> = {
  MonitorCog,
  Code2,
  FileSpreadsheet,
  Cog,
};

export default function Skills() {
  return (
    <section id="skills" className="bg-canvas py-24 md:py-32">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="Technical skills"
          description="Tools, languages and engineering methods I work with."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, i) => {
            const Icon = iconMap[group.icon] ?? Cog;
            return (
              <Reveal key={group.category} delay={i * 0.08}>
                <article className="group h-full rounded-xl border border-line bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="inline-flex rounded-lg bg-navy p-3 text-sky transition-colors duration-300 group-hover:bg-steel">
                    <Icon size={20} aria-hidden />
                  </span>
                  <h3 className="mt-4 font-display font-bold text-navy">
                    {group.category}
                  </h3>
                  <div className="mt-2 h-px w-8 bg-sky" aria-hidden />
                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink/85">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-steel/50" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
