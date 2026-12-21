import type { Metadata } from "next";
import Link from "next/link";
import GlobalDirectoryClient from "@/components/global/GlobalDirectoryClient";
import { Globe2, ShieldCheck, Zap, ArrowRight, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "Global Battery Industry Directory & OEM Standards",
  description:
    "Explore the worldwide directory of 100+ battery manufacturers across automotive, two-wheeler, industrial, solar, and EV segments, and see how Goodwin Batteries benchmarks against global OEM leaders.",
};

export default function GlobalIndustryPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-[#F6F8F7] text-slate-900">
      {/* Precision Obsidian Hero */}
      <section className="bg-obsidian-hero bg-grid-pattern-dark text-white py-16 md:py-24 border-b border-white/10 relative overflow-hidden">
        <div className="container relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 mb-6">
            <Globe2 size={14} className="text-emerald-400" />
            <span className="text-emerald-300 text-[11px] font-mono font-bold tracking-widest uppercase">
              Global Industry Intelligence • 8 Regions
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black uppercase tracking-tight leading-[1.06] mb-6 max-w-4xl">
            GLOBAL BATTERY <span className="text-emerald-400">MANUFACTURING</span> LANDSCAPE
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed mb-8">
            Goodwin Batteries engineers its automotive, two-wheeler VRLA, and tall tubular inverter lines to meet international JIS, DIN, and BCI benchmarks set by the world&apos;s leading battery manufacturers. Explore our structured global directory below.
          </p>

          <div className="flex flex-wrap gap-3 text-xs font-mono">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-slate-200">
              <Award size={14} className="text-[#F5B800]" />
              <span>100+ Global Manufacturers</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-slate-200">
              <Zap size={14} className="text-emerald-400" />
              <span>Lead-Acid, VRLA AGM, Solar &amp; EV</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-slate-200">
              <ShieldCheck size={14} className="text-emerald-400" />
              <span>Excel / CSV Export Ready</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Directory */}
      <section className="py-12 md:py-16">
        <div className="container">
          <GlobalDirectoryClient mode="public" />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#0B1215] text-white border-t border-white/10">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-400 mb-2">
              OEM &amp; Private-Label Partnerships
            </p>
            <h2 className="text-2xl sm:text-3xl font-heading font-black uppercase">
              Looking for Indian Automotive &amp; Two-Wheeler Battery Supply?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/dealer-distributor"
              className="px-6 py-3.5 rounded-xl bg-[#00843D] hover:bg-[#00A84F] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors"
            >
              Partner With Goodwin <ArrowRight size={15} />
            </Link>
            <Link
              href="/products"
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Browse Our Catalogue
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
