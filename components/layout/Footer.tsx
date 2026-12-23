"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ArrowRight, ShieldCheck, Zap, Award, Globe2 } from "lucide-react";
import { useGlobalSettings } from "@/components/GlobalSettingsProvider";

export default function Footer() {
  const settings = useGlobalSettings();

  return (
    <footer className="bg-[#0B1215] text-slate-300 pt-16 pb-10 border-t border-white/10 relative overflow-hidden">
      {/* Subtle Top Emerald Accent Line */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00A84F] to-transparent opacity-80" />
      <div className="absolute -top-32 right-1/4 w-96 h-96 bg-[#00843D]/12 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Precision Helpline & Action Strip */}
      <div className="container relative z-10 mb-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                Toll-Free Customer Care
              </p>
              <a
                href="tel:9220404411"
                className="text-lg font-mono font-bold text-white hover:text-emerald-400 transition-colors"
              >
                92204 04411
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6">
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-[#F5B800] shrink-0">
              <Zap size={20} />
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                Dealership &amp; Distributorship
              </p>
              <a
                href="tel:9667724411"
                className="text-lg font-mono font-bold text-white hover:text-[#F5B800] transition-colors"
              >
                96677 24411
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                Digital QR Warranty
              </p>
              <Link
                href="/warranty"
                className="text-sm font-bold text-emerald-400 hover:text-emerald-300 transition-colors inline-flex items-center gap-1.5 mt-0.5"
              >
                Verify Serial Number <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 self-start bg-white/95 px-3.5 py-2 rounded-xl shadow-sm"
            >
              <Image
                src="/assets/logo/tilak.svg"
                alt="Tirupati Tilak"
                width={22}
                height={26}
                className="object-contain shrink-0"
              />
              <span className="h-6 w-px bg-slate-200" aria-hidden="true" />
              <Image
                src="/assets/logo/Goodwin.png"
                alt={settings?.company_name || "Goodwin Batteries"}
                width={134}
                height={42}
                className="object-contain"
              />
            </Link>

            <p className="text-[11px] font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5 mt-1">
              <Award size={14} /> {settings?.tagline || "India's Everyday Power Choice"}
            </p>

            <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
              Engineered to global OEM standards with pure calcium-tin radial alloy grids, 30G vibration protection, and tropicalized thermal endurance. Powering two-wheelers, cars, commercial fleets, and homes across India.
            </p>

            <div className="flex gap-2 mt-2">
              {[
                { name: "Facebook", code: "Fb", url: "https://facebook.com/goodwinbatteries" },
                { name: "Instagram", code: "Ig", url: "https://instagram.com/goodwinbatteries" },
                { name: "YouTube", code: "Yt", url: "https://youtube.com/@goodwinbatteries" },
                { name: "Twitter/X", code: "X", url: "https://twitter.com/goodwinbattery" },
                { name: "LinkedIn", code: "In", url: "https://linkedin.com/company/goodwinbatteries" },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 text-slate-300 flex items-center justify-center hover:bg-[#00843D] hover:text-white hover:border-[#00843D] transition-all text-xs font-bold font-heading"
                  title={s.name}
                >
                  {s.code}
                </a>
              ))}
            </div>
          </div>

          {/* Battery Categories */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-heading font-bold mb-5 text-xs uppercase tracking-widest flex items-center gap-2">
              <Zap size={14} className="text-emerald-400" /> Battery Lineup
            </h4>
            <ul className="flex flex-col gap-3 text-xs font-medium">
              {[
                { label: "Two-Wheeler (VRLA AGM Pro)", href: "/products?category=two-wheeler" },
                { label: "Car & SUV (High Cold Crank)", href: "/products?category=automotive" },
                { label: "Commercial & Tractor Fleets", href: "/products?category=commercial" },
                { label: "Tubular Inverter & Solar Power", href: "/products?category=inverter" },
                { label: "Electric Vehicle & E-Rickshaw", href: "/products?category=e-rickshaw" },
                { label: "20W-40 4T Motorcycle Engine Oil", href: "/products?category=engine-oil" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight
                      size={12}
                      className="text-emerald-400 opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all"
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/upcoming-products"
                  className="text-[#F5B800] font-bold hover:text-amber-300 transition-colors inline-flex items-center gap-2"
                >
                  Upcoming R&amp;D Pipeline
                  <span className="text-[9px] font-mono bg-[#F5B800] text-[#0B1215] font-black px-1.5 py-0.5 rounded">
                    NEW
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore & Tools */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-heading font-bold mb-5 text-xs uppercase tracking-widest flex items-center gap-2">
              <Globe2 size={14} className="text-emerald-400" /> Tools &amp; Ecosystem
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs font-medium">
              {[
                { label: "Vehicle Battery Finder", href: "/battery-finder" },
                { label: "Global Battery Directory", href: "/global-industry", highlight: true },
                { label: "Instant Warranty Lookup", href: "/warranty" },
                { label: "Customer Login & Orders", href: "/account/login" },
                { label: "Track My Order", href: "/track-order" },
                { label: "Manufacturing Gallery", href: "/gallery" },
                { label: "Battery Care & Blogs", href: "/blogs" },
                { label: "Vision & Mission 2030", href: "/vision" },
                { label: "Dealer Locator", href: "/dealers" },
                { label: "Become a Dealer", href: "/dealer-distributor" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={
                      item.highlight
                        ? "text-emerald-400 font-bold hover:text-emerald-300 transition-colors"
                        : "text-slate-400 hover:text-white transition-colors"
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices & Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-heading font-bold mb-5 text-xs uppercase tracking-widest">
              Offices &amp; Operations
            </h4>
            <ul className="flex flex-col gap-4 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">
                  <strong className="text-white">Head Office:</strong>
                  <br />
                  Shop No. 51, Gokhale Market, Opp. Tis Hazari Court, Delhi – 110054
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">
                  <strong className="text-white">Corporate Office:</strong>
                  <br />
                  202, 2nd Floor – Samiksh Landmark, Near Choithram Circle, A.B. Road, Indore – 452012
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-emerald-400 shrink-0" />
                <a
                  href="mailto:sales@goodwinbatteries.com"
                  className="text-slate-300 hover:text-emerald-400 transition-colors font-mono"
                >
                  sales@goodwinbatteries.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} {settings?.company_name || "Goodwin Batteries"}. All rights reserved. Registered Trademark.
          </p>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
            <Link href="/account/login" className="text-emerald-400 font-bold hover:underline">
              Customer Login
            </Link>
            <Link href="/privacy" className="text-slate-400 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-slate-400 hover:text-white transition-colors">
              Terms of Use
            </Link>
            <Link href="/admin/login" className="text-slate-400 hover:text-white transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
