import { leadership } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

function StatusChip({ status }: { status: string }) {
  if (!status) return null;
  const isPresent = status === "Present";
  return (
    <span
      className={`rounded-full px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] ${
        isPresent ? "bg-sky/20 text-steel" : "bg-line/70 text-muted"
      }`}
    >
      {status}
    </span>
  );
}

export default function Leadership() {
  return (
    <section id="leadership" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeading
          eyebrow="Leadership"
          title="Leadership & community engagement"
          description="Roles across technical societies, student organizations and campus life."
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Timeline rail */}
          <div
            className="absolute bottom-2 left-[7px] top-2 w-px bg-line md:left-[9px]"
            aria-hidden
          />

          <ol className="space-y-8">
            {leadership.map((item, i) => {
              const isPresent = item.status === "Present";
              return (
                <Reveal key={item.role + item.organization} delay={i * 0.06}>
                  <li className="relative pl-10 md:pl-12">
                    {/* Node */}
                    <span
                      className={`absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 md:h-[19px] md:w-[19px] ${
                        isPresent
                          ? "border-sky bg-white"
                          : "border-line bg-canvas"
                      }`}
                      aria-hidden
                    >
                      {isPresent && (
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky md:h-2 md:w-2" />
                      )}
                    </span>

                    <div className="rounded-xl border border-line bg-canvas/70 p-5 transition-all duration-300 hover:border-steel/40 hover:bg-white hover:shadow-card md:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display font-bold text-navy">
                          {item.role}
                        </h3>
                        <StatusChip status={item.status} />
                      </div>
                      <p className="mt-1 text-sm font-medium text-steel">
                        {item.organization}
                      </p>
                      {item.description && (
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
