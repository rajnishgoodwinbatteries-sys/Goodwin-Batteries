import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import HairlineBatteryFigure from "@/components/brand/HairlineBatteryFigure";
import { ShieldCheck, Check, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "About Goodwin Batteries — Our Brand Story, Mission & Values",
  description:
    "Discover the Goodwin Batteries brand story, mission, vision, core values, and commitment to customers, dealers, and distributors across India.",
};

const CORE_VALUES = [
  {
    name: "Trust",
    detail: "Earned through honest communication, consistent quality, and standing behind every battery we supply.",
  },
  {
    name: "Quality",
    detail: "Disciplined manufacturing and testing standards across automotive, two-wheeler, commercial, and backup categories.",
  },
  {
    name: "Reliability",
    detail: "Dependable starting power and sustained performance built for Indian driving and climate conditions.",
  },
  {
    name: "Innovation",
    detail: "Continuous improvements in VRLA, automotive, and deep-cycle energy storage solutions.",
  },
  {
    name: "Customer Commitment",
    detail: "Responsive support and accessible digital warranty verification well beyond the initial purchase.",
  },
  {
    name: "Partnership",
    detail: "Fair, transparent, long-term commercial relationships with dealers, distributors, and workshops.",
  },
];

const COMMITMENTS = [
  {
    group: "Customers",
    text: "Dependable starting power, clear warranty processes, and responsive care whenever support is needed.",
  },
  {
    group: "Dealers",
    text: "Consistent product availability, straightforward commercial communication, and long-term business support.",
  },
  {
    group: "Distributors",
    text: "Structured regional partnership opportunities across multiple automotive and backup battery categories.",
  },
  {
    group: "Automotive businesses & workshops",
    text: "Reliable fitment across two-wheelers, cars, commercial fleets, and institutional applications.",
  },
  {
    group: "Service partners",
    text: "Clear digital warranty verification tools that streamline customer inspections and claims.",
  },
  {
    group: "Employees",
    text: "A responsible, safety-conscious workplace built on accountability and shared growth.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-white text-slate-900">
      <PageHero
        eyebrow="Goodwin Batteries · Your Trusted Power Source"
        title={
          <>
            Power that moves you.{" "}
            <span className="text-emerald-400">Trust that stays with you.</span>
          </>
        }
        description="Goodwin Batteries is an Indian automotive battery and energy solutions brand focused on dependable power, consistent quality, and long-term partnerships with drivers, dealers, and distributors."
      />

      {/* The Beginning — Our Story */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-slate-900 tracking-tight">
                Our story
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Reliable power sits quietly behind every daily journey and every running business. When a battery fails without warning, it stops a morning commute, delays a delivery fleet, or disrupts work at home. Goodwin Batteries was built around a straightforward purpose: to offer dependable automotive and backup battery solutions that people and trade partners can rely on every day.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                Across Indian roads, high ambient temperatures, stop-start urban traffic, and demanding commercial routes place constant stress on a battery. Rather than chasing short-term hype, Goodwin focuses on consistent product quality, practical engineering, and clear warranty support.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                Equally central to our story is our trade network. Battery distributors, spare-parts dealers, retailers, and workshop technicians are the people who stand face to face with vehicle owners. We build Goodwin as a transparent, commercially dependable partner for the entire Indian mobility ecosystem.
              </p>
            </div>

            <div className="lg:col-span-5">
              <HairlineBatteryFigure />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Brand Promise */}
      <section className="py-16 md:py-20 bg-[#F6F8F7] border-b border-slate-200">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-7">
              <h3 className="text-lg font-heading font-semibold text-slate-900 mb-3">
                Our mission
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To deliver dependable automotive and energy storage battery solutions backed by transparent warranty support and lasting relationships with customers, dealers, and distributors across India.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-7">
              <h3 className="text-lg font-heading font-semibold text-slate-900 mb-3">
                Our vision
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To grow Goodwin Batteries into one of India&apos;s most respected and widely accessible battery brands, recognized for consistent product reliability, strong regional distribution, and dependable energy solutions.
              </p>
            </div>

            <div className="bg-[#0B1215] text-white border border-white/10 rounded-2xl p-7">
              <h3 className="text-lg font-heading font-semibold text-emerald-400 mb-3">
                Our brand promise
              </h3>
              <p className="text-base font-heading font-medium text-white mb-2">
                Power That Moves You. Trust That Stays With You.
              </p>
              <p className="text-xs font-mono text-slate-400 uppercase tracking-wide">
                Your Trusted Power Source.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Six Core Values */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="container">
          <div className="max-w-2xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-slate-900 tracking-tight mb-2">
              Six core values
            </h2>
            <p className="text-slate-600 text-base">
              The principles that guide our product standards, customer support, and business partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_VALUES.map((val) => (
              <div
                key={val.name}
                className="p-6 rounded-2xl bg-[#F6F8F7] border border-slate-200"
              >
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck size={17} className="text-[#00843D]" />
                  <h3 className="text-base font-heading font-semibold text-slate-900">
                    {val.name}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{val.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-16 md:py-20 bg-[#F6F8F7] border-b border-slate-200">
        <div className="container">
          <div className="max-w-2xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-slate-900 tracking-tight mb-2">
              Our commitment
            </h2>
            <p className="text-slate-600 text-base">
              How Goodwin Batteries serves every part of the automotive and energy ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COMMITMENTS.map((item) => (
              <div
                key={item.group}
                className="p-6 rounded-2xl bg-white border border-slate-200"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Check size={16} className="text-[#00843D]" />
                  <h3 className="text-base font-heading font-semibold text-slate-900">
                    {item.group}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offices & Partner CTA */}
      <section className="py-16 bg-obsidian-hero bg-grid-pattern-dark text-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-white mb-4">
                Connect with Goodwin Batteries
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-300">
                <div className="flex items-start gap-2.5">
                  <MapPin size={16} className="text-emerald-400 shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-white">Delhi Head Office</div>
                    <div>Shop No. 51, Gokhale Market, Opp. Tis Hazari Court, Delhi – 110054</div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin size={16} className="text-emerald-400 shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-white">Indore Corporate Office</div>
                    <div>202, 2nd Floor – Samiksh Landmark, Near Choithram Circle, A.B. Road, Indore – 452012</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3">
              <Link
                href="/dealer-distributor"
                className="px-6 py-3.5 rounded-xl bg-[#00843D] hover:bg-[#00662F] text-white text-sm font-medium transition-colors text-center"
              >
                Partner with Goodwin
              </Link>
              <a
                href="tel:+919667724411"
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-medium transition-colors inline-flex items-center justify-center gap-2"
              >
                <Phone size={15} className="text-emerald-400" />
                <span>96677 24411</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
