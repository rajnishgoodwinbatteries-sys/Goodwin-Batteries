"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  ShieldCheck,
  Zap,
  MapPin,
  BatteryCharging,
  Search,
  Bike,
  Car,
  Truck,
  Globe2,
  Battery,
  Phone,
  Check,
  ChevronRight,
  Droplets,
} from "lucide-react";
import VehicleFinder from "@/components/vehicle-finder/VehicleFinder";
import QuickEnquiryForm from "@/components/forms/QuickEnquiryForm";
import HairlineBatteryFigure from "@/components/brand/HairlineBatteryFigure";
import VideoShowcaseSection from "@/components/home/VideoShowcaseSection";
import {
  FadeInUp,
  StaggerContainer,
  StaggerCard,
  FloatingProduct,
} from "@/components/motion/MotionPrimitives";
import { motion } from "framer-motion";
import { GlobalSettings } from "@/components/GlobalSettingsProvider";
import { getProductPricing, formatINR } from "@/lib/pricing";

const CORE_VALUES = [
  {
    title: "Trust",
    desc: "Transparent communication and dependable after-sales support for every driver and dealer.",
  },
  {
    title: "Quality",
    desc: "Consistent manufacturing discipline across every two-wheeler, automotive, and backup battery.",
  },
  {
    title: "Reliability",
    desc: "Engineered for steady starting power across Indian roads, heat, and daily commutes.",
  },
  {
    title: "Innovation",
    desc: "Practical improvements in sealed VRLA, automotive, and deep-cycle inverter battery design.",
  },
  {
    title: "Customer Commitment",
    desc: "Digital warranty verification and responsive care before and after every purchase.",
  },
  {
    title: "Partnership",
    desc: "Long-term commercial relationships built with dealers, distributors, and workshops across India.",
  },
];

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
  const [activeTab, setActiveTab] = useState<"finder" | "warranty" | "dealer">("finder");
  const [quickSerial, setQuickSerial] = useState("");
  const [quickCity, setQuickCity] = useState("");
  const [selectedSeries, setSelectedSeries] = useState("all");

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
    <div className="flex flex-col w-full bg-white text-slate-900 font-sans">
      {/* 1. HERO — Quiet obsidian stage, one bright real product moment */}
      <section className="relative w-full bg-obsidian-hero bg-grid-pattern-dark text-white border-b border-white/10 pt-14 pb-24 lg:pt-20 lg:pb-28 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #00A84F 0%, transparent 70%)" }}
        />
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 max-w-2xl"
            >
              <p className="text-emerald-400 text-xs font-mono tracking-wide uppercase mb-4">
                Goodwin Batteries · Your Trusted Power Source
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-heading font-semibold text-white leading-[1.06] tracking-tight mb-6">
                Power that moves you.{" "}
                <span className="text-emerald-400">Trust that stays with you.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-8">
                Dependable automotive, two-wheeler, commercial, and inverter batteries built for Indian roads and everyday reliability.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <a
                  href="#quick-assistant"
                  className="bg-[#00843D] hover:bg-[#00662F] text-white px-7 py-3.5 rounded-xl font-medium text-sm transition-all hover:scale-[1.02] active:scale-[0.98] inline-flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40"
                >
                  <BatteryCharging size={18} />
                  <span>Find battery for your vehicle</span>
                </a>
                <Link
                  href="/products"
                  className="bg-white/10 hover:bg-white/15 text-white border border-white/15 px-7 py-3.5 rounded-xl font-medium text-sm transition-all hover:scale-[1.02] active:scale-[0.98] inline-flex items-center justify-center gap-2"
                >
                  <span>Explore catalogue</span>
                  <ChevronRight size={16} />
                </Link>
              </div>
            </motion.div>

            {/* Right Product Stage — Animated real Goodwin battery photograph */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <FloatingProduct className="relative w-full max-w-md aspect-square flex items-center justify-center">
                <Image
                  src="/assets/products/goodwin-12vgw-tz5lb.png"
                  alt="Goodwin Batteries 12V Two-Wheeler VRLA Battery"
                  fill
                  className="object-contain drop-shadow-[0_24px_48px_rgba(0,168,79,0.28)]"
                  priority
                />
              </FloatingProduct>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK ASSISTANT DOCK */}
      <section id="quick-assistant" className="relative z-20 -mt-12 pb-16 bg-[#F6F8F7]">
        <div className="container">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 shadow-sm">
            {/* Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-slate-200 pb-4 mb-6">
              {[
                { id: "finder" as const, label: "Find battery by vehicle", icon: BatteryCharging },
                { id: "warranty" as const, label: "Check warranty status", icon: ShieldCheck },
                { id: "dealer" as const, label: "Locate nearest dealer", icon: MapPin },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? "bg-[#0B1215] text-white"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    <Icon size={16} className={active ? "text-emerald-400" : "text-slate-500"} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {activeTab === "finder" && (
              <div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-6">
                  {[
                    { name: "Motorcycle", icon: Bike, type: "motorcycle" },
                    { name: "Scooter", icon: Battery, type: "scooter" },
                    { name: "Car & SUV", icon: Car, type: "car" },
                    { name: "Inverter & Solar", icon: Zap, type: "inverter" },
                    { name: "All vehicles", icon: Search, type: "" },
                  ].map((v) => {
                    const Icon = v.icon;
                    return (
                      <Link
                        key={v.name}
                        href={v.type ? `/battery-finder?type=${v.type}` : `/battery-finder`}
                        className="bg-[#F6F8F7] hover:bg-emerald-50/70 border border-slate-200 hover:border-[#00843D] p-4 rounded-xl flex flex-col items-center justify-center text-center transition-colors group"
                      >
                        <Icon
                          size={20}
                          className="text-slate-600 group-hover:text-[#00843D] mb-2 transition-colors"
                        />
                        <span className="text-sm font-medium text-slate-900">{v.name}</span>
                      </Link>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-100">
                  <p className="text-sm text-slate-600">
                    Search by vehicle brand, model, or battery code to see compatible Goodwin models.
                  </p>
                  <Link
                    href="/battery-finder"
                    className="bg-[#00843D] hover:bg-[#00662F] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors text-center shrink-0"
                  >
                    Open battery finder
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "warranty" && (
              <div className="max-w-xl">
                <label
                  htmlFor="home-serial"
                  className="block text-sm font-medium text-slate-900 mb-2"
                >
                  Battery serial number
                </label>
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
                    id="home-serial"
                    type="text"
                    value={quickSerial}
                    onChange={(e) => setQuickSerial(e.target.value.toUpperCase())}
                    placeholder="GW-TZ5LB-260924-00128"
                    className="flex-1 bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 font-mono uppercase focus:outline-none focus:border-[#00843D]"
                  />
                  <button
                    type="submit"
                    className="bg-[#00843D] hover:bg-[#00662F] text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer"
                  >
                    Verify warranty
                  </button>
                </form>
              </div>
            )}

            {activeTab === "dealer" && (
              <div className="max-w-xl">
                <label
                  htmlFor="home-city"
                  className="block text-sm font-medium text-slate-900 mb-2"
                >
                  City, district, or pincode
                </label>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    router.push(`/dealers?q=${encodeURIComponent(quickCity)}`);
                  }}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <input
                    id="home-city"
                    type="text"
                    value={quickCity}
                    onChange={(e) => setQuickCity(e.target.value)}
                    placeholder="Delhi, Indore, Jaipur, 452012"
                    className="flex-1 bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#00843D]"
                  />
                  <button
                    type="submit"
                    className="bg-[#00843D] hover:bg-[#00662F] text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer"
                  >
                    Find dealers
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. BATTERY CATEGORIES */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-slate-900 tracking-tight mb-2">
                Batteries by application
              </h2>
              <p className="text-slate-600 text-base">
                Purpose-built lead-acid, VRLA, and tubular battery lines for vehicles and power backup.
              </p>
            </div>
            <Link
              href="/products"
              className="text-sm font-medium text-[#00843D] hover:text-[#00662F] transition-colors shrink-0"
            >
              View all categories
            </Link>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              {
                title: "Two-wheeler",
                icon: Bike,
                href: "/products?category=two-wheeler",
                desc: "Sealed VRLA batteries built for daily commutes, road vibration, and reliable starting.",
                cta: "Explore bike batteries",
              },
              {
                title: "Passenger car & SUV",
                icon: Car,
                href: "/products?category=automotive",
                desc: "Automotive starter batteries built for city stop-start traffic and Indian heat.",
                cta: "Explore car batteries",
              },
              {
                title: "Commercial & tractor",
                icon: Truck,
                href: "/products?category=commercial",
                desc: "Heavy-duty batteries for trucks, agricultural machinery, and commercial fleets.",
                cta: "Explore commercial range",
              },
              {
                title: "Inverter & solar",
                icon: Zap,
                href: "/products?category=inverter",
                desc: "Deep-cycle backup batteries for dependable home and business power continuity.",
                cta: "Explore inverter range",
              },
              {
                title: "4T Engine Oil",
                icon: Droplets,
                href: "/products?category=engine-oil",
                desc: "BS6 compliant 20W-40 4T fully synthetic motorcycle oil (API SL / JASO MA2 · 900 ml).",
                cta: "Explore engine oil",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <StaggerCard
                  key={card.title}
                  className="bg-[#F6F8F7] border border-slate-200 hover:border-[#00843D] hover:shadow-md rounded-2xl p-6 flex flex-col justify-between transition-all"
                >
                  <div>
                    <Icon size={20} className="text-[#00843D] mb-4" />
                    <h3 className="text-lg font-heading font-semibold text-slate-900 mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">{card.desc}</p>
                  </div>
                  <Link
                    href={card.href}
                    className="text-sm font-medium text-[#00843D] hover:text-[#00662F] transition-colors"
                  >
                    {card.cta}
                  </Link>
                </StaggerCard>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. BRAND STORY & INTERACTIVE HAIRLINE ENGINEERING BLUEPRINT */}
      <section className="py-16 md:py-24 bg-[#F6F8F7] border-b border-slate-200">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Interactive Cursor-Responsive Hairline Battery Figure */}
            <div className="lg:col-span-5">
              <HairlineBatteryFigure />
              <div className="mt-4 p-5 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-heading font-semibold text-slate-900">
                    Global battery industry directory
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Explore 100+ worldwide manufacturers across 8 regions with CSV export.
                  </p>
                </div>
                <Link
                  href="/global-industry"
                  className="text-xs font-medium text-[#00843D] hover:text-[#00662F] shrink-0 flex items-center gap-1"
                >
                  <Globe2 size={14} />
                  <span>Explore</span>
                </Link>
              </div>
            </div>

            {/* Right: Authentic Goodwin Brand Story & 6 Core Values */}
            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-slate-900 tracking-tight mb-4">
                Why drivers and dealers choose Goodwin
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-8 max-w-2xl">
                Goodwin Batteries exists to provide dependable power solutions and lasting commercial partnerships across India. Every product and service touchpoint is guided by six core values.
              </p>

              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {CORE_VALUES.map((val) => (
                  <StaggerCard
                    key={val.title}
                    className="p-5 rounded-xl bg-white border border-slate-200 hover:border-[#00843D]/60 hover:shadow-sm transition-all"
                  >
                    <h3 className="text-base font-heading font-semibold text-slate-900 mb-1.5">
                      {val.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{val.desc}</p>
                  </StaggerCard>
                ))}
              </StaggerContainer>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="px-5 py-2.5 rounded-lg bg-[#0B1215] hover:bg-[#00843D] text-white text-sm font-medium transition-colors"
                >
                  Read the Goodwin story
                </Link>
                <Link
                  href="/why-goodwin"
                  className="px-5 py-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 text-sm font-medium transition-colors"
                >
                  Why Goodwin
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED BATTERIES */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-slate-900 tracking-tight mb-2">
                Featured batteries
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Browse popular Goodwin models with verified warranty options and online pricing.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: "all", label: "Featured" },
                { id: "engine-oil", label: "Engine oil" },
                { id: "two-wheeler", label: "Two-wheeler" },
                { id: "automotive", label: "Car & SUV" },
                { id: "inverter", label: "Inverter" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedSeries(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors border cursor-pointer ${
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
                className="ml-2 text-sm font-medium text-[#00843D] hover:text-[#00662F]"
              >
                Full catalogue
              </Link>
            </div>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {displayProducts.map((product) => {
              const pricing = getProductPricing(product);
              return (
                <StaggerCard
                  key={product.id}
                  className="bg-white border border-slate-200 hover:border-[#00843D] hover:shadow-lg rounded-2xl overflow-hidden flex flex-col justify-between transition-all group"
                >
                  <div>
                    <div className="relative h-52 p-6 flex items-center justify-center bg-[#F6F8F7] border-b border-slate-100 overflow-hidden">
                      <Image
                        src={product.image || "/assets/logo/Goodwin.png"}
                        alt={product.name}
                        fill
                        className="object-contain p-5 transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-5">
                      <p className="text-xs text-slate-500 mb-1">
                        {product.series || product.category || "Goodwin Battery"}
                      </p>
                      <h3 className="font-heading font-semibold text-base text-slate-900 mb-3 truncate">
                        {product.name}
                      </h3>

                      <div className="flex items-center justify-between text-xs text-slate-600 pb-3 mb-3 border-b border-slate-100 tabular-nums">
                        <span>{product.ah || "Standard"}</span>
                        <span>{product.voltage || "12V"}</span>
                        <span className="text-[#00843D] font-medium">
                          {product.warranty || "Warranty"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 flex items-center justify-between gap-2">
                    <div className="tabular-nums">
                      <div className="font-heading font-semibold text-lg text-slate-900 leading-none">
                        {formatINR(pricing.price)}
                      </div>
                      {pricing.mrp > pricing.price && (
                        <span className="text-xs text-slate-400 line-through">
                          {formatINR(pricing.mrp)}
                        </span>
                      )}
                    </div>
                    <Link
                      href={`/products/${product.slug}`}
                      className="text-xs font-medium bg-[#F6F8F7] hover:bg-[#00843D] text-slate-900 hover:text-white px-3.5 py-2 rounded-lg transition-colors border border-slate-200 hover:border-[#00843D]"
                    >
                      View specs
                    </Link>
                  </div>
                </StaggerCard>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 5B. GOODWIN IN MOTION — HINGLISH REELS & 360° PRODUCT VIDEOS */}
      <VideoShowcaseSection />

      {/* 6. EMBEDDED VEHICLE BATTERY FINDER */}
      <section id="battery-finder" className="py-16 md:py-20 bg-[#F6F8F7] border-b border-slate-200">
        <div className="container">
          <div className="max-w-2xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-slate-900 tracking-tight mb-2">
              Match your exact vehicle
            </h2>
            <p className="text-slate-600 text-base">
              Select your vehicle make, model, or inverter requirement to compare compatible Goodwin batteries.
            </p>
          </div>
          <VehicleFinder />
        </div>
      </section>

      {/* 7. B2B DEALER & DISTRIBUTOR PARTNERSHIP */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-slate-900 tracking-tight mb-4">
                Partner with Goodwin Batteries
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-6 max-w-lg">
                We welcome dealership, distributorship, and wholesale bulk purchase enquiries from automotive trade partners across India.
              </p>

              <ul className="space-y-2.5 text-sm text-slate-700 mb-8">
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#00843D] shrink-0" />
                  <span>Multiple automotive, two-wheeler, and inverter categories</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#00843D] shrink-0" />
                  <span>Bulk pricing and MOQ tailored to your business requirements</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-[#00843D] shrink-0" />
                  <span>Direct B2B business desk (Aman Rajarwal · +91 96677 24411)</span>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/dealer-distributor"
                  className="bg-[#00843D] hover:bg-[#00662F] text-white px-6 py-3.5 rounded-xl text-sm font-medium transition-colors text-center"
                >
                  Explore B2B &amp; bulk pricing
                </Link>
                <a
                  href="tel:+919667724411"
                  className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 px-6 py-3.5 rounded-xl text-sm font-medium transition-colors inline-flex items-center justify-center gap-2"
                >
                  <Phone size={15} className="text-[#00843D]" />
                  <span>Call 96677 24411</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 max-w-lg lg:ml-auto w-full bg-[#F6F8F7] rounded-2xl p-6 sm:p-8 border border-slate-200">
              <h3 className="text-lg font-heading font-semibold text-slate-900 mb-1">
                Quick business enquiry
              </h3>
              <p className="text-sm text-slate-600 mb-5">
                Share your contact details and requirements to hear back from our team.
              </p>
              <QuickEnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL BRAND CLOSING */}
      <section className="py-16 md:py-20 bg-obsidian-hero bg-grid-pattern-dark text-white text-center">
        <FadeInUp className="container max-w-3xl">
          <p className="text-emerald-400 text-xs font-mono tracking-wide uppercase mb-3">
            Your Trusted Power Source
          </p>
          <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-white tracking-tight mb-4">
            Power that moves you. Trust that stays with you.
          </h2>
          <p className="text-slate-300 text-base max-w-xl mx-auto mb-8">
            Find the right battery for your vehicle, verify your digital warranty, or connect with an authorized Goodwin dealer near you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/battery-finder"
              className="bg-[#00843D] hover:bg-[#00662F] text-white px-7 py-3.5 rounded-xl text-sm font-medium transition-colors"
            >
              Find your battery
            </Link>
            <Link
              href="/dealers"
              className="bg-white/10 hover:bg-white/15 text-white border border-white/15 px-7 py-3.5 rounded-xl text-sm font-medium transition-colors"
            >
              Locate a dealer
            </Link>
          </div>
        </FadeInUp>
      </section>
    </div>
  );
}
