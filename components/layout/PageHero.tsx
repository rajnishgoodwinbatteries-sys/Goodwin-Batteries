"use client";

import React from "react";
import { motion } from "framer-motion";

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
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, #00A84F 0%, transparent 70%)" }}
      />
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={isCentered ? "text-center max-w-4xl mx-auto" : "max-w-4xl"}
        >
          <p className="text-emerald-400 text-xs font-mono tracking-wide uppercase mb-4">
            {eyebrow}
          </p>

          <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-heading font-semibold text-white tracking-tight leading-[1.08] mb-5">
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
        </motion.div>
      </div>
    </section>
  );
}
