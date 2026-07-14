import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal
      className={`mb-12 md:mb-16 ${centered ? "mx-auto max-w-2xl text-center" : "max-w-3xl"}`}
    >
      <p
        className={`font-mono text-xs uppercase tracking-[0.22em] ${
          dark ? "text-sky" : "text-steel"
        } flex items-center gap-3 ${centered ? "justify-center" : ""}`}
      >
        <span className={`h-px w-8 ${dark ? "bg-sky/60" : "bg-steel/50"}`} aria-hidden />
        {eyebrow}
        {centered && <span className="h-px w-8 bg-steel/50" aria-hidden />}
      </p>
      <h2
        className={`mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
