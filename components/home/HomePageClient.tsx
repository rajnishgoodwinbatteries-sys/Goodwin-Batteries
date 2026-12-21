"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ChevronRight,
  ShieldCheck,
  Zap,
  ArrowRight,
  MapPin,
  BatteryCharging,
  Search,
  Sparkles,
  Award,
  Flame,
  PhoneCall,
  Check,
  Cpu,
  Shield,
  Layers,
  Wrench,
  Bike,
  Car,
  Truck,
  Globe2,
  Compass,
  Factory,
  BookOpen,
  Battery,
} from "lucide-react";
import VehicleFinder from "@/components/vehicle-finder/VehicleFinder";
import QuickEnquiryForm from "@/components/forms/QuickEnquiryForm";
import ScrollBatteryShowcase from "@/components/animations/ScrollBatteryShowcase";
import TiltCard3D from "@/components/animations/TiltCard3D";
import AnimatedCounter from "@/components/animations/AnimatedCounter";
import Image from "next/image";
import { GlobalSettings } from "@/components/GlobalSettingsProvider";
import { getProductPricing, formatINR } from "@/lib/pricing";

gsap.registerPlugin(ScrollTrigger);

export default function HomePageClient({
  applications = [],
  products = [],
  settings,
}: {
  applications: any[];
  products?: any[];
  settings: GlobalSettings | null;
}) {
  const router = useRouter();
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<"finder" | "warranty" | "dealer">("finder");
  const [quickSerial, setQuickSerial] = useState("");
  const [quickCity, setQuickCity] = useState("");
  const [selectedSeries, setSelectedSeries] = useState("all");

  useEffect(() => {
    const container = pageRef.current;
    if (!container) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".gsap-stagger-grid").forEach((grid) => {
        const cards = grid.querySelectorAll(":scope > *");
        if (!cards.length) return;
        gsap.from(cards, {
          y: 26,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: grid,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const publishedProducts = products.filter((p) => p.is_published !== false);

  const featuredProducts =
    publishedProducts.filter((p) => p.is_featured).length > 0
      ? publishedProducts.filter((p) => p.is_featured).slice(0, 4)
      : publishedProducts.slice(0, 4);

  const filteredHomeProducts =
    selectedSeries === "all"
      ? featuredProducts
      : publishedProducts
          .filter((p) => {
            const cat = (p.category || "").toLowerCase();
            const ser = (p.series || "").toLowerCase();
            return cat.includes(selectedSeries) || ser.includes(selectedSeries);
          })
          .slice(0, 4);

  const displayProducts = filteredHomeProducts.length > 0 ? filteredHomeProducts : featuredProducts;

  return (
    <div ref={pageRef} className="flex flex-col w-full bg-white text-slate-900 overflow-hidden font-sans">
      {/* 1. PRECISION INDUSTRIAL OEM HERO (Obsidian High-Contrast) */}
      <section className="relative w-full min-h-[86vh] flex flex-col justify-center pt-16 pb-28 lg:pt-20 lg:pb-32 overflow-hidden bg-obsidian-hero bg-grid-pattern-dark text-white">
        {/* Atmospheric Radial Energy Orbs */}
        <div className="absolute top-16 right-[14%] w-[440px] h-[440px] bg-[#00A84F]/18 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute bottom-12 left-[6%] w-80 h-80 bg-[#F5B800]/10 rounded-full blur-[110px] pointer-events-none" />

        <div className="container relative z-20 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-10">
          {/* Left Copy & Telemetry */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="flex flex-col items-start w-full lg:w-7/12 max-w-2xl"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-300 text-[11px] font-mono font-bold tracking-widest uppercase">
                OEM-Grade Calcium-Tin • 100% Maintenance-Free
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-heading font-black text-white leading-[1.03] tracking-tight mb-6 uppercase">
              UNCOMPROMISING <br />
              <span className="text-emerald-400">POWER.</span>{" "}
              <span className="text-white">RELENTLESS DRIVE.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 mb-8 leading-relaxed max-w-xl">
              Engineered to global JIS &amp; DIN standards for Indian roads and 55°C+ tropical heat. Maximum cold-cranking amps, 30G vibration armor, and paperless digital warranty for motorcycles, cars, fleets, and solar inverters.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto mb-10">
              <a
                href="#quick-assistant"
                className="bg-[#00843D] hover:bg-[#00A84F] text-white px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2.5 shadow-xl shadow-emerald-950/60 active:scale-[0.98]"
              >
                <BatteryCharging size={18} />
                Find Battery For Vehicle
              </a>
              <Link
                href="/products"
                className="bg-white/[0.08] hover:bg-white/[0.14] text-white px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 border border-white/15 active:scale-[0.98]"
              >
                Explore 30+ Catalogue
                <ChevronRight size={16} />
              </Link>
            </div>

            {/* Precision Telemetry Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full border-t border-white/10 pt-6">
              {[
                { val: "550+", label: "Cold Cranking Amps", accent: "text-emerald-400" },
                { val: "30G", label: "Vibration Armor", accent: "text-white" },
                { val: "72M", label: "Max Warranty", accent: "text-[#F5B800]" },
                { val: "500+", label: "Dealer Network", accent: "text-emerald-400" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className={`text-xl sm:text-2xl font-mono font-black ${stat.accent}`}>
                    {stat.val}
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium leading-tight mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right 3D Product Showcase Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
            className="w-full lg:w-5/12 relative h-[360px] sm:h-[450px] lg:h-[500px] flex items-center justify-center"
          >
            {/* Orbital Rings */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-emerald-500/20 animate-spin [animation-duration:40s] pointer-events-none" />
            <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-dashed border-white/15 animate-spin [animation-duration:28s] [animation-direction:reverse] pointer-events-none" />
            <div className="absolute w-64 h-64 bg-[#00A84F]/25 rounded-full blur-[90px] pointer-events-none" />

            {/* Product Image */}
            <div className="relative w-full h-full max-w-md flex items-center justify-center z-10 drop-shadow-[0_28px_55px_rgba(0,168,79,0.28)]">
              <Image
                src="/assets/products/goodwin-12vgw-tz5lb.png"
                alt="Goodwin High Performance Battery"
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Floating Telemetry Card 1 */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut" }}
              className="absolute top-3 sm:top-6 left-1 sm:left-2 z-20 glass-dark px-3.5 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-2xl"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34D399]" />
              <div>
                <div className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                  Cranking Power
                </div>
                <div className="text-xs font-mono font-bold text-white">550+ Cold Amps</div>
              </div>
            </motion.div>

            {/* Floating Telemetry Card 2 */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut" }}
              className="absolute bottom-4 sm:bottom-8 right-1 sm:right-2 z-20 glass-dark px-3.5 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-2xl"
            >
              <div className="p-2 rounded-xl bg-amber-500/15 text-[#F5B800]">
                <ShieldCheck size={16} />
              </div>
              <div>
                <div className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                  Digital Warranty
                </div>
                <div className="text-xs font-bold text-[#F5B800]">Fast Dealer Swap</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. FLOATING INTERACTIVE COMMAND DOCK */}
      <section id="quick-assistant" className="relative z-30 -mt-14 pb-16 bg-[#F6F8F7]">
        <div className="container">
          <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-8 shadow-2xl shadow-slate-900/10">
            {/* Tab Navigation */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-6">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 w-full sm:w-auto">
                {[
                  { id: "finder" as const, label: "1. Find Battery by Vehicle", icon: BatteryCharging },
                  { id: "warranty" as const, label: "2. Check Warranty Status", icon: ShieldCheck },
                  { id: "dealer" as const, label: "3. Locate Nearest Dealer", icon: MapPin },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? "bg-[#0B1215] text-white shadow-md"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                      }`}
                    >
                      <Icon size={15} className={active ? "text-emerald-400" : "text-slate-400"} />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="hidden lg:flex items-center gap-2 text-[11px] font-mono text-slate-500 shrink-0">
                <Sparkles size={13} className="text-[#00843D]" />
                <span>575+ Verified OEM Fitments</span>
              </div>
            </div>

            {/* Tab 1: Vehicle Finder */}
            {activeTab === "finder" && (
              <div className="animate-in fade-in duration-200">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 mb-6">
                  {[
                    { name: "Motorcycle / Bike", icon: Bike, type: "motorcycle", count: "491+ Models" },
                    { name: "Scooter / Gearless", icon: Battery, type: "scooter", count: "66+ Models" },
                    { name: "Car & Commercial", icon: Car, type: "car", count: "High CCA Range" },
                    { name: "Inverter & Solar", icon: Zap, type: "inverter", count: "150Ah – 250Ah" },
                    { name: "All Fitments", icon: Search, type: "", count: "575+ Verified" },
                  ].map((v) => {
                    const Icon = v.icon;
                    return (
                      <Link
                        key={v.name}
                        href={v.type ? `/battery-finder?type=${v.type}` : `/battery-finder`}
                        className="bg-[#F6F8F7] hover:bg-emerald-50/60 border border-slate-200 hover:border-[#00843D] p-4 rounded-2xl flex flex-col items-center justify-center text-center transition-all group hover:-translate-y-0.5"
                      >
                        <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 group-hover:border-[#00843D] group-hover:bg-[#00843D] text-slate-700 group-hover:text-white flex items-center justify-center mb-3 transition-colors shadow-2xs">
                          <Icon size={20} />
                        </div>
                        <span className="text-xs font-heading font-bold text-slate-900 group-hover:text-[#00843D] transition-colors mb-0.5">
                          {v.name}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">{v.count}</span>
                      </Link>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-[#F6F8F7] border border-slate-200/80">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#00843D]/10 text-[#00843D] flex items-center justify-center shrink-0">
                      <Search size={19} />
                    </div>
                    <div>
                      <div className="text-sm font-heading font-bold text-slate-900">
                        Know your vehicle model or battery code?
                      </div>
                      <div className="text-xs text-slate-500">
                        Search our OEM vehicle &amp; inverter fitment matrix for instant match &amp; live INR price.
                      </div>
                    </div>
                  </div>
                  <Link
                    href="/battery-finder"
                    className="w-full sm:w-auto bg-[#00843D] hover:bg-[#00662F] text-white px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors text-center shrink-0"
                  >
                    Open Instant Match Finder &rarr;
                  </Link>
                </div>
              </div>
            )}

            {/* Tab 2: Warranty Verification */}
            {activeTab === "warranty" && (
              <div className="animate-in fade-in duration-200 max-w-2xl py-2">
                <h3 className="text-lg font-heading font-bold text-slate-900 mb-1">
                  Instant Digital Warranty Verification
                </h3>
                <p className="text-xs text-slate-500 mb-5">
                  Enter the serial number stamped on your Goodwin battery or QR sticker (e.g.{" "}
                  <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">GW-TZ5LB-260924-00128</code>):
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (quickSerial) {
                      router.push(`/warranty?serial=${encodeURIComponent(quickSerial)}`);
                    }
                  }}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <input
                    type="text"
                    value={quickSerial}
                    onChange={(e) => setQuickSerial(e.target.value.toUpperCase())}
                    placeholder="Enter Serial Number..."
                    className="flex-1 bg-[#F6F8F7] border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 font-mono uppercase focus:bg-white focus:outline-none focus:border-[#00843D]"
                  />
                  <button
                    type="submit"
                    className="bg-[#00843D] hover:bg-[#00662F] text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShieldCheck size={16} />
                    Verify Now
                  </button>
                </form>

                <div className="flex flex-wrap items-center gap-4 mt-4 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1">
                    <Check size={12} className="text-[#00843D]" /> Instant expiry lookup
                  </span>
                  <span className="flex items-center gap-1">
                    <Check size={12} className="text-[#00843D]" /> Authorized dealer authentication
                  </span>
                  <span className="flex items-center gap-1">
                    <Check size={12} className="text-[#00843D]" /> Paperless replacement
                  </span>
                </div>
              </div>
            )}

            {/* Tab 3: Dealer Locator */}
            {activeTab === "dealer" && (
              <div className="animate-in fade-in duration-200 max-w-2xl py-2">
                <h3 className="text-lg font-heading font-bold text-slate-900 mb-1">
                  Find Nearest Authorized Goodwin Dealer
                </h3>
                <p className="text-xs text-slate-500 mb-5">
                  Enter your city, district, or 6-digit pincode to locate certified sales and warranty swap partners:
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    router.push(`/dealers?q=${encodeURIComponent(quickCity)}`);
                  }}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <input
                    type="text"
                    value={quickCity}
                    onChange={(e) => setQuickCity(e.target.value)}
                    placeholder="e.g. Delhi, Indore, Jaipur, 452012..."
                    className="flex-1 bg-[#F6F8F7] border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-[#00843D]"
                  />
                  <button
                    type="submit"
                    className="bg-[#00843D] hover:bg-[#00662F] text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MapPin size={16} />
                    Search Stores
                  </button>
                </form>

                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span>
                    Over <strong>500+ service points</strong> nationwide.
                  </span>
                  <Link href="/dealer-distributor" className="text-[#00843D] font-bold hover:underline">
                    Become a Dealer Partner &rarr;
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. APPLICATION DOMAINS (Precision Industrial Bento) */}
      <section className="py-20 bg-white relative">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#00843D] text-[11px] font-mono font-bold tracking-widest uppercase mb-3">
                Specialized Chemistries
              </div>
              <h2 className="text-3xl sm:text-5xl font-heading font-black text-slate-900 uppercase tracking-tight leading-[1.06]">
                ENGINEERED FOR EVERY LOAD PROFILE
              </h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base max-w-md leading-relaxed">
              From high-vibration two-wheeler VRLA cells to deep-cycle solar tall tubular plates, each Goodwin line is tuned for its exact duty cycle.
            </p>
          </div>

          <div className="gsap-stagger-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Two-Wheeler VRLA",
                spec: "2.5Ah – 9Ah • AGM",
                icon: Bike,
                href: "/products?category=two-wheeler",
                cta: "Explore Bike Range",
                desc: "Factory-sealed AGM VRLA batteries built for pothole vibration, zero water top-up, and instant cold-start torque.",
                bullets: ["Spill-proof sealed AGM build", "Instant cold-morning crank", "TZ4LB, TZ5LB, TZ7, XL5LB"],
              },
              {
                title: "Passenger Car & SUV",
                spec: "35Ah – 75Ah • Ca-Sn",
                icon: Car,
                href: "/products?category=automotive",
                cta: "Explore Car Range",
                desc: "High-CCA starter power built for modern infotainment loads, stop-start city traffic, and 55°C+ engine bays.",
                bullets: ["Ultra-low self-discharge", "High cranking amps (CCA)", "Up to 60M warranty tiers"],
              },
              {
                title: "Commercial & Fleet",
                spec: "100Ah – 200Ah • 30G",
                icon: Truck,
                href: "/products?category=commercial",
                cta: "Explore Heavy Duty",
                desc: "Reinforced lead grids engineered for long-haul trucks, tractors, and non-stop commercial logistics duty.",
                bullets: ["Anti-shock internal ribs", "Deep cyclic recovery", "Heavy-duty 100Ah–200Ah"],
              },
              {
                title: "Inverter & Solar",
                spec: "150Ah – 250Ah • Tubular",
                icon: Zap,
                href: "/products?category=inverter",
                cta: "Explore Solar Range",
                desc: "High-surface-area tall tubular plates designed for frequent deep power outages and solar charge acceptance.",
                bullets: ["1200+ deep discharge cycles", "Fast recharge acceptance", "Up to 72M warranty"],
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-[#F6F8F7] border border-slate-200 hover:border-[#00843D] rounded-3xl p-6 transition-all group hover:-translate-y-1.5 flex flex-col justify-between hover:shadow-xl hover:bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 group-hover:bg-[#00843D] group-hover:border-[#00843D] text-[#00843D] group-hover:text-white flex items-center justify-center transition-colors shadow-2xs">
                        <Icon size={22} />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-slate-500 bg-white border border-slate-200 px-2.5 py-1 rounded-lg">
                        {card.spec}
                      </span>
                    </div>

                    <h3 className="text-xl font-heading font-bold text-slate-900 mb-2 group-hover:text-[#00843D] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-5">{card.desc}</p>

                    <div className="space-y-2 text-xs text-slate-700 font-medium mb-6">
                      {card.bullets.map((b) => (
                        <div key={b} className="flex items-center gap-2">
                          <Check size={14} className="text-[#00843D] shrink-0" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={card.href}
                    className="text-xs font-bold text-[#00843D] hover:text-[#00662F] flex items-center justify-between uppercase tracking-wider pt-4 border-t border-slate-200/80"
                  >
                    <span>{card.cta}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4A. SCROLL-DRIVEN 3D BATTERY SHOWCASE */}
      <ScrollBatteryShowcase />

      {/* 4B. ENGINEERING ARCHITECTURE + GLOBAL OEM STANDARDS BENCHMARK */}
      <section className="gsap-reveal py-20 bg-[#F6F8F7] border-b border-slate-200 relative">
        <div className="container">
          <div className="flex flex-col lg:flex-row items-center gap-14">
            {/* Left Technical Anatomy Card */}
            <div className="w-full lg:w-1/2">
              <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xl p-7 sm:p-8">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00843D] bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    Metallurgy &amp; Architecture
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">JIS / DIN / BCI / IS</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-heading font-black text-slate-900 mb-6 uppercase leading-tight">
                  BUILT TO DEFY INDIAN HEAT &amp; SHOCK.
                </h3>

                <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden bg-[#0B1215] border border-slate-200 flex items-center justify-center p-4">
                  <Image
                    src="/assets/categories/commercial-heavy-duty.jpg"
                    alt="Goodwin Heavy Duty Engineering"
                    fill
                    className="object-cover opacity-30"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1215] via-[#0B1215]/60 to-transparent" />
                  <div className="relative z-10 text-center px-4">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-400 flex items-center justify-center mx-auto mb-3">
                      <Cpu size={28} />
                    </div>
                    <div className="text-xl font-heading font-black text-white uppercase tracking-tight">
                      99.99% Pure Calcium-Tin Alloy
                    </div>
                    <div className="text-xs text-slate-300 mt-1 max-w-sm">
                      Refined lead radial grids with anti-corrosive silver/tin additives for minimal water loss.
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mt-5">
                  <div className="p-3.5 rounded-xl bg-[#F6F8F7] border border-slate-200">
                    <div className="text-xl font-mono font-black text-[#00843D]">30G</div>
                    <div className="text-[11px] text-slate-500 leading-tight mt-0.5">Vibration Proofing</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F6F8F7] border border-slate-200">
                    <div className="text-xl font-mono font-black text-amber-600">55°C+</div>
                    <div className="text-[11px] text-slate-500 leading-tight mt-0.5">Under-Hood Thermal</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F6F8F7] border border-slate-200">
                    <div className="text-xl font-mono font-black text-slate-900">99.8%</div>
                    <div className="text-[11px] text-slate-500 leading-tight mt-0.5">First-Crank Rate</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 4 Core Pillars */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-[#00843D] uppercase mb-3">
                <Sparkles size={13} /> Benchmarked Against Global Leaders
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-slate-900 uppercase tracking-tight mb-5 leading-[1.06]">
                FOUR PILLARS OF DEPENDABILITY
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-7">
                Engineered alongside global benchmarks from Japan, Europe, and North America, Goodwin&apos;s cell architecture is purpose-built for extreme Indian operating conditions:
              </p>

              <div className="space-y-3.5">
                {[
                  {
                    num: "01",
                    title: "Ultra-Dense Active Paste Formulation",
                    desc: "High-density lead oxide maximizes plate surface contact for instantaneous ignition in sub-zero mornings.",
                    icon: Flame,
                  },
                  {
                    num: "02",
                    title: "Anti-Corrosion Calcium-Tin Radial Grids",
                    desc: "Virtually eliminates electrolyte water loss—zero top-ups required with sustained terminal conductivity.",
                    icon: Shield,
                  },
                  {
                    num: "03",
                    title: "Reinforced Polypropylene 30G Armor",
                    desc: "High-impact polymer shell absorbs relentless chassis shocks across rough highways and rural roads.",
                    icon: Layers,
                  },
                  {
                    num: "04",
                    title: "Flame-Arrestor Micro-Porous Vents",
                    desc: "Prevents external spark ingress while safely venting internal gas pressure under rapid alternator charging.",
                    icon: Wrench,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.num}
                      className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#00843D] transition-colors shadow-2xs"
                    >
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 text-[#00843D] flex items-center justify-center shrink-0">
                        <Icon size={18} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-[10px] font-mono font-bold text-[#00843D]">{item.num}</span>
                          <h4 className="text-sm sm:text-base font-heading font-bold text-slate-900">
                            {item.title}
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Global Directory Callout */}
              <div className="mt-6 p-4 rounded-2xl bg-[#0B1215] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Globe2 size={19} />
                  </div>
                  <div>
                    <div className="text-xs font-heading font-bold text-white">
                      Global Battery Manufacturers Directory
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Explore 100+ worldwide OEMs across 8 regions &amp; export Excel/CSV data.
                    </div>
                  </div>
                </div>
                <Link
                  href="/global-industry"
                  className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 shrink-0"
                >
                  Open Directory <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED BATTERIES CATALOGUE SHOWCASE */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
            <div>
              <div className="text-[11px] font-mono font-bold tracking-widest text-[#00843D] uppercase mb-2">
                Factory-Direct Lineup
              </div>
              <h2 className="text-3xl sm:text-5xl font-heading font-black text-slate-900 uppercase">
                FEATURED BATTERIES
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: "all", label: "Featured" },
                { id: "two-wheeler", label: "Two-Wheeler" },
                { id: "automotive", label: "Car & SUV" },
                { id: "inverter", label: "Inverter & Solar" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedSeries(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                    selectedSeries === tab.id
                      ? "bg-[#0B1215] text-white border-[#0B1215]"
                      : "bg-[#F6F8F7] text-slate-700 border-slate-200 hover:border-[#00843D]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
              <Link
                href="/products"
                className="ml-1 text-xs font-bold text-[#00843D] hover:text-[#00662F] flex items-center gap-1 uppercase tracking-wider group"
              >
                All 30+ Models
                <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="gsap-stagger-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayProducts.map((product) => {
              const pricing = getProductPricing(product);
              return (
                <TiltCard3D key={product.id} maxTilt={6}>
                  <div className="h-full bg-white border border-slate-200 rounded-3xl overflow-hidden hover:border-[#00843D] transition-all flex flex-col group shadow-xs hover:shadow-xl">
                    {/* Visual Area */}
                    <div className="relative h-56 p-6 flex items-center justify-center bg-[#F6F8F7] border-b border-slate-100 overflow-hidden">
                      <div className="w-full h-full relative z-10">
                        <Image
                          src={product.image || "/assets/logo/Goodwin.png"}
                          alt={product.name}
                          fill
                          className="object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="absolute top-3 right-3 bg-[#0B1215] text-emerald-400 text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg shadow-xs">
                        {product.warranty || "36M Warranty"}
                      </div>
                      {pricing.discountPercent > 0 && (
                        <div className="absolute top-3 left-3 bg-[#00843D] text-white text-[10px] font-mono font-bold uppercase px-2 py-1 rounded-lg">
                          {pricing.discountPercent}% OFF
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="p-5 flex flex-col flex-1 justify-between">
                      <div>
                        <div className="text-[10px] font-mono font-bold text-[#00843D] uppercase tracking-widest mb-1">
                          {product.series || product.category || "Goodwin Automotive"}
                        </div>
                        <h3 className="font-heading font-bold text-lg text-slate-900 mb-3 group-hover:text-[#00843D] transition-colors truncate">
                          {product.name}
                        </h3>

                        <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
                          <div className="bg-[#F6F8F7] px-2.5 py-1.5 rounded-xl border border-slate-200/80">
                            <span className="text-[9px] font-mono text-slate-400 block uppercase">Capacity</span>
                            <strong className="font-mono text-slate-900">{product.ah || "Standard"}</strong>
                          </div>
                          <div className="bg-[#F6F8F7] px-2.5 py-1.5 rounded-xl border border-slate-200/80">
                            <span className="text-[9px] font-mono text-slate-400 block uppercase">Voltage</span>
                            <strong className="font-mono text-slate-900">{product.voltage || "12V"}</strong>
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div>
                          <div className="font-mono font-black text-lg text-slate-900 leading-none">
                            {formatINR(pricing.price)}
                          </div>
                          {pricing.mrp > pricing.price && (
                            <span className="text-[11px] font-mono text-slate-400 line-through">
                              {formatINR(pricing.mrp)}
                            </span>
                          )}
                        </div>
                        <Link
                          href={`/products/${product.slug}`}
                          className="text-xs font-bold bg-[#F6F8F7] hover:bg-[#00843D] text-slate-900 hover:text-white px-3.5 py-2 rounded-xl flex items-center gap-1 transition-colors border border-slate-200 hover:border-[#00843D]"
                        >
                          Specs <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </TiltCard3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. COMPLETE VEHICLE FINDER EMBED */}
      <section id="battery-finder" className="gsap-reveal py-20 bg-[#F6F8F7] relative">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#00843D] text-[11px] font-mono font-bold tracking-widest uppercase mb-3">
              Precision Matching Engine
            </div>
            <h2 className="text-3xl sm:text-5xl font-heading font-black text-slate-900 uppercase tracking-tight mb-4">
              FIND YOUR EXACT VEHICLE MATCH
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Select your vehicle make, model, or inverter backup requirement to compare warranty tiers, live INR prices, and instant dealer lookup.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <VehicleFinder />
          </div>
        </div>
      </section>

      {/* 7. DEALER & DISTRIBUTOR PARTNERSHIP HUB */}
      <section className="py-20 bg-white relative overflow-hidden border-t border-slate-200">
        <div className="container relative z-10 flex flex-col lg:flex-row items-center justify-between gap-14">
          <div className="w-full lg:w-1/2">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold tracking-widest text-[#00843D] uppercase mb-3">
              <Award size={14} /> Business Opportunities
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black text-slate-900 mb-6 uppercase leading-[1.05]">
              PARTNER WITH <br />
              <span className="text-[#00843D]">GOODWIN.</span>
            </h2>
            <p className="text-base text-slate-600 mb-8 leading-relaxed max-w-lg">
              Join India&apos;s fastest-expanding automotive power network. Enjoy direct manufacturer margins, territory protection, digital QR warranty automation, and consistent factory dispatch.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-2xl bg-[#F6F8F7] border border-slate-200">
                <div className="text-lg font-heading font-black text-[#00843D]">High Margins</div>
                <div className="text-xs text-slate-500 mt-0.5">Direct factory dealer pricing</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#F6F8F7] border border-slate-200">
                <div className="text-lg font-heading font-black text-amber-600">Instant Claims</div>
                <div className="text-xs text-slate-500 mt-0.5">Paperless QR warranty swaps</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5">
              <Link
                href="/dealer-distributor"
                className="bg-[#0B1215] hover:bg-[#00843D] text-white px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all text-center shadow-lg"
              >
                Apply as Dealer / Distributor
              </Link>
              <Link
                href="/contact"
                className="bg-white hover:bg-[#F6F8F7] text-slate-800 px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all text-center border border-slate-300"
              >
                Speak with Sales Team
              </Link>
            </div>
          </div>

          <div className="w-full lg:w-1/2 max-w-md bg-[#F6F8F7] rounded-3xl shadow-xl p-6 sm:p-8 border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[#00843D]">
                <PhoneCall size={20} />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-slate-900">Direct Sales Enquiry</h3>
                <p className="text-xs text-slate-500">Regional sales desk responds within 4 business hours.</p>
              </div>
            </div>
            <QuickEnquiryForm />
          </div>
        </div>
      </section>

      {/* 8. GOODWIN ECOSYSTEM GRID */}
      <section className="py-20 bg-[#F6F8F7] border-t border-slate-200">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="text-[11px] font-mono font-bold tracking-widest text-[#00843D] uppercase mb-2">
                The Goodwin Ecosystem
              </div>
              <h2 className="text-3xl sm:text-5xl font-heading font-black text-slate-900 uppercase">
                EXPLORE FURTHER
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Discover our automated manufacturing labs, global industry directory, 2030 sustainability roadmap, and technical battery guides.
            </p>
          </div>

          <div className="gsap-stagger-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                tag: "Global Directory",
                title: "100+ Global OEMs",
                desc: "Interactive directory of worldwide automotive, two-wheeler, solar & EV battery manufacturers with CSV export.",
                href: "/global-industry",
                cta: "Explore Directory",
                icon: Globe2,
              },
              {
                tag: "Plant & Labs",
                title: "Manufacturing Gallery",
                desc: "Walk through our automated formation lines, lead-alloy casting, and 30G vibration testing dynos.",
                href: "/gallery",
                cta: "View Plant Media",
                icon: Factory,
              },
              {
                tag: "Roadmap 2030",
                title: "Vision & R&D Pipeline",
                desc: "Preview upcoming heavy E-Rickshaw batteries, VoltMax solar tall tubular, and smart LFP lithium packs.",
                href: "/vision",
                cta: "Explore Roadmap",
                icon: Compass,
              },
              {
                tag: "Knowledge Hub",
                title: "Battery Care & Blogs",
                desc: "Technical guides on inverter sizing, cold-cranking diagnostics, and maintenance to double battery life.",
                href: "/blogs",
                cta: "Read Expert Guides",
                icon: BookOpen,
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white border border-slate-200 hover:border-[#00843D] rounded-3xl p-6 transition-all group hover:-translate-y-1 flex flex-col justify-between shadow-2xs hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-[#F6F8F7] border border-slate-200 group-hover:bg-[#00843D] group-hover:text-white text-[#00843D] flex items-center justify-center transition-colors">
                        <Icon size={20} />
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase text-slate-500 bg-[#F6F8F7] border border-slate-200 px-2.5 py-0.5 rounded-full">
                        {card.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-heading font-bold text-slate-900 mb-2 group-hover:text-[#00843D] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-6">{card.desc}</p>
                  </div>
                  <Link
                    href={card.href}
                    className="text-xs font-bold text-[#00843D] hover:text-[#00662F] flex items-center gap-1.5 pt-4 border-t border-slate-100"
                  >
                    {card.cta} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. HIGH-CONTRAST TRUST COUNTERS & FINAL CTA */}
      <section className="gsap-reveal py-20 bg-obsidian-hero bg-grid-pattern-dark text-white text-center border-t border-white/10">
        <div className="container max-w-4xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-14 pb-12 border-b border-white/10">
            <div>
              <div className="text-3xl sm:text-4xl font-mono font-black text-white mb-1">
                <AnimatedCounter target={500} suffix="+" />
              </div>
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                Authorized Retailers
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-mono font-black text-emerald-400 mb-1">
                <AnimatedCounter target={99.8} decimals={1} suffix="%" />
              </div>
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                First Start Reliability
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-mono font-black text-[#F5B800] mb-1">
                <AnimatedCounter target={72} suffix="M" />
              </div>
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                Max Warranty
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-mono font-black text-white mb-1">
                <AnimatedCounter target={100} suffix="%" />
              </div>
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                Made in India
              </div>
            </div>
          </div>

          <h2 className="text-3xl sm:text-5xl font-heading font-black text-white mb-5 uppercase tracking-tight">
            EXPERIENCE THE POWER OF <span className="text-emerald-400">GOODWIN</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mb-8">
            Find the exact battery for your two-wheeler, passenger car, commercial fleet, or solar inverter today.
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5 justify-center">
            <Link
              href="/battery-finder"
              className="bg-[#00843D] hover:bg-[#00A84F] text-white px-9 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-xl shadow-emerald-950/60"
            >
              Match Your Vehicle Now
            </Link>
            <Link
              href="/dealers"
              className="bg-white/10 hover:bg-white/15 text-white px-9 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all border border-white/15"
            >
              Locate Local Store
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
