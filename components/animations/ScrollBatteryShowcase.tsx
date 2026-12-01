"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, ShieldCheck, Layers, Flame, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

const SHOWCASE_STAGES = [
  {
    id: "grid",
    badge: "01 / METALLURGY",
    title: "Pure Calcium-Tin Alloy Grids",
    metric: "99.99%",
    metricLabel: "Refined Lead Purity",
    description:
      "Anti-corrosive radial grids engineered for tropical Indian heat up to 55°C. Minimizes water loss and self-discharge for months of reliable storage.",
    icon: Flame,
    accent: "from-emerald-500/20 to-teal-500/5",
    image: "/assets/products/goodwin-12vgw-tz5lb.png",
    specHighlight: "Zero Acid Stratification • Ultra-Low Self Discharge",
  },
  {
    id: "shell",
    badge: "02 / CHASSIS ARMOR",
    title: "30G Vibration-Proof Casing",
    metric: "30G",
    metricLabel: "Shock Resistance",
    description:
      "Reinforced high-impact polypropylene shell with internal anti-shock ribs absorbs harsh potholes and constant engine vibrations on Indian highways.",
    icon: Layers,
    accent: "from-amber-500/20 to-emerald-500/5",
    image: "/assets/products/Goodwin mockups/TZ4LB /TZ4LB__Green 48M.png",
    specHighlight: "Spill-Proof AGM VRLA • Flame-Arrestor Safety Vents",
  },
  {
    id: "crank",
    badge: "03 / IGNITION SURGE",
    title: "High-Density Cranking Power",
    metric: "550+",
    metricLabel: "Cold Cranking Amps",
    description:
      "Ultra-dense active paste formulation maximizes plate surface contact, delivering instant first-crank starts even during freezing North Indian winters.",
    icon: Zap,
    accent: "from-blue-500/20 to-emerald-500/5",
    image: "/assets/products/Goodwin mockups/XL5LB /XL5LB__BLACK GREEN 48M.png",
    specHighlight: "Instant Ignition Torque • Rapid Alternator Recharge",
  },
  {
    id: "warranty",
    badge: "04 / PEACE OF MIND",
    title: "Paperless Digital Warranty",
    metric: "72M",
    metricLabel: "Max Warranty Coverage",
    description:
      "Every Goodwin battery carries a laser-tracked QR serial identity for 10-second online registration and hassle-free swap at 500+ authorized dealers.",
    icon: ShieldCheck,
    accent: "from-emerald-600/25 to-amber-500/10",
    image: "/assets/products/Goodwin Batteries/Goodwin Inverter Battery 150AH.png",
    specHighlight: "48M Two-Wheeler Pro • 72M Tall Tubular Inverter",
  },
];

export default function ScrollBatteryShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const batteryStageRef = useRef<HTMLDivElement>(null);
  const orbitRingRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Scrubbed ScrollTrigger across the story stages (AirPods Pro-inspired motion)
      ScrollTrigger.create({
        trigger: section,
        start: "top 65%",
        end: "bottom 45%",
        scrub: 0.6,
        onUpdate: (self) => {
          const p = self.progress;
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${p})`;
          }
          if (batteryStageRef.current) {
            const rotY = (p - 0.5) * 22;
            const scale = 0.94 + Math.sin(p * Math.PI) * 0.1;
            const yShift = (0.5 - p) * 24;
            gsap.set(batteryStageRef.current, {
              rotateY: rotY,
              scale,
              y: yShift,
            });
          }
          if (orbitRingRef.current) {
            gsap.set(orbitRingRef.current, {
              rotation: p * 180,
            });
          }
          const idx = Math.min(
            SHOWCASE_STAGES.length - 1,
            Math.floor(p * SHOWCASE_STAGES.length)
          );
          setActiveIndex(idx);
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const current = SHOWCASE_STAGES[activeIndex];
  const ActiveIcon = current.icon;

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-slate-950 text-white relative overflow-hidden border-y border-slate-800"
    >
      {/* Dynamic Atmospheric Glow */}
      <div
        className={clsx(
          "absolute inset-0 bg-gradient-to-br transition-all duration-700 pointer-events-none",
          current.accent
        )}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(0,132,61,0.16),transparent_60%)] pointer-events-none" />

      <div className="container relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-emerald-300 text-[11px] font-black uppercase tracking-widest mb-4">
              <Sparkles size={13} className="text-amber-400" /> Interactive Scroll Showcase
            </div>
            <h2 className="text-3xl sm:text-5xl font-heading font-black uppercase tracking-tight leading-[1.06]">
              ENGINEERED FROM THE{" "}
              <span className="text-emerald-400">INSIDE OUT.</span>
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-md">
            Scroll through or tap any engineering layer below to explore how Goodwin batteries outlast conventional cells on Indian roads.
          </p>
        </div>

        {/* Scrubbed Progress Track */}
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mb-10">
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#00843D] via-emerald-400 to-amber-400 will-change-transform"
            style={{ transform: "scaleX(0.25)" }}
          />
        </div>

        {/* Main 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: 3D Scrubbed Visual Stage */}
          <div
            className="lg:col-span-6 relative h-[380px] sm:h-[460px] flex items-center justify-center rounded-3xl bg-white/[0.04] border border-white/10 overflow-hidden p-8"
            style={{ perspective: 1200 }}
          >
            {/* Orbital Telemetry Ring */}
            <div
              ref={orbitRingRef}
              className="absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full border border-dashed border-emerald-400/25 pointer-events-none"
            />
            <div className="absolute w-56 h-56 rounded-full bg-[#00843D]/20 blur-[80px] pointer-events-none" />

            {/* Top HUD Tag */}
            <div className="absolute top-5 left-5 z-20 bg-slate-900/80 backdrop-blur-md border border-white/15 px-3.5 py-2 rounded-xl flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#00843D]/20 text-emerald-400 flex items-center justify-center">
                <ActiveIcon size={17} />
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest text-emerald-300">
                  {current.badge}
                </div>
                <div className="text-xs font-bold text-white">{current.title}</div>
              </div>
            </div>

            {/* Bottom Metric HUD */}
            <div className="absolute bottom-5 right-5 z-20 bg-slate-900/90 backdrop-blur-md border border-emerald-500/30 px-4 py-2.5 rounded-2xl text-right shadow-2xl">
              <div className="text-2xl sm:text-3xl font-heading font-black text-emerald-400 leading-none">
                {current.metric}
              </div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-300 mt-1">
                {current.metricLabel}
              </div>
            </div>

            {/* Scrubbed 3D Product Image */}
            <div
              ref={batteryStageRef}
              className="relative w-64 h-64 sm:w-80 sm:h-80 will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.9, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.06, y: -12 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="relative w-full h-full drop-shadow-[0_28px_45px_rgba(0,132,61,0.35)]"
                >
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Interactive Story Layers */}
          <div className="lg:col-span-6 space-y-3.5">
            {SHOWCASE_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={clsx(
                    "w-full text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden",
                    isActive
                      ? "bg-white/10 border-emerald-400/70 shadow-xl shadow-emerald-950/50"
                      : "bg-white/[0.03] border-white/10 hover:bg-white/[0.06] hover:border-white/25"
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={clsx(
                        "w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border transition-colors",
                        isActive
                          ? "bg-[#00843D] text-white border-emerald-400"
                          : "bg-white/5 text-slate-400 border-white/10"
                      )}
                    >
                      <Icon size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                          {stage.badge}
                        </span>
                        <span className="text-xs font-black text-amber-300">{stage.metric}</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-heading font-bold text-white mb-1">
                        {stage.title}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">{stage.description}</p>
                      {isActive && (
                        <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center gap-2 text-[11px] font-bold text-emerald-300">
                          <CheckCircle2 size={13} />
                          <span>{stage.specHighlight}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}

            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                href="/battery-finder"
                className="bg-[#00843D] hover:bg-[#006830] text-white px-6 py-3.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2 shadow-lg shadow-emerald-900/40"
              >
                Launch Instant Battery Finder <ArrowRight size={15} />
              </Link>
              <Link
                href="/products"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/15 px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2"
              >
                Explore 30+ Models
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
