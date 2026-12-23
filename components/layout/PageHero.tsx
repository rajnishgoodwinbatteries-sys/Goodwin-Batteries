import React from "react";

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  align?: "left" | "center";
  children?: React.ReactNode;
}

/**
 * Unified Goodwin Batteries Precision Industrial OEM Page Hero.
 * Ensures every public page shares the exact same obsidian hero,
 * Goodwin emerald accents, typography scale, and responsive spacing.
 */
export default function PageHero({
  eyebrow,
  title,
  description,
  align = "left",
  children,
}: PageHeroProps) {
  const isCentered = align === "center";

  return (
    <section className="bg-obsidian-hero bg-grid-pattern-dark text-white py-14 md:py-20 border-b border-white/10 relative overflow-hidden">
      <div className="container relative z-10">
        <div className={isCentered ? "text-center max-w-4xl mx-auto" : "max-w-4xl"}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-emerald-300 text-[11px] font-mono font-bold tracking-widest uppercase">
              {eyebrow}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black text-white uppercase tracking-tight leading-[1.06] mb-5">
            {title}
          </h1>

          <p
            className={`text-slate-300 text-base sm:text-lg leading-relaxed ${
              isCentered ? "max-w-2xl mx-auto" : "max-w-2xl"
            } ${children ? "mb-8" : ""}`}
          >
            {description}
          </p>

          {children}
        </div>
      </div>
    </section>
  );
}
