"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  BatteryCharging,
  Briefcase,
  ShieldCheck,
  Phone,
  MapPin,
  Zap,
  ChevronDown,
  Sparkles,
  ShoppingBag,
  Truck,
  User,
  Car,
  Bike,
  Tractor,
  BookOpen,
  Factory,
  Compass,
  Award,
  Globe2,
  ArrowRight,
  Droplets,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import Image from "next/image";
import { useGlobalSettings } from "@/components/GlobalSettingsProvider";
import { useCart } from "@/context/CartContext";

const productCategories = [
  {
    name: "Two-Wheeler VRLA",
    href: "/products?category=two-wheeler",
    icon: Bike,
    spec: "2.5Ah – 9Ah • AGM Sealed",
    desc: "High-crank maintenance-free bike & scooter batteries",
  },
  {
    name: "Car & SUV Automotive",
    href: "/products?category=automotive",
    icon: Car,
    spec: "35Ah – 75Ah • High CCA",
    desc: "Calcium-tin grid power for modern passenger vehicles",
  },
  {
    name: "Commercial & Fleet",
    href: "/products?category=commercial",
    icon: Truck,
    spec: "100Ah – 200Ah • 30G Shock",
    desc: "Heavy-duty vibration-proof haulage & logistics batteries",
  },
  {
    name: "Tractor & Agriculture",
    href: "/products?category=tractors",
    icon: Tractor,
    spec: "High Torque • Tropicalized",
    desc: "Rugged farm-grade cranking power for field duty",
  },
  {
    name: "Inverter & Solar Tubular",
    href: "/products?category=inverter",
    icon: Zap,
    spec: "150Ah – 250Ah • 1200+ Cycles",
    desc: "Deep-cycle tall tubular backup for homes & offices",
  },
  {
    name: "20W-40 4T Engine Oil",
    href: "/products?category=engine-oil",
    icon: Droplets,
    spec: "900 ml • API SL / JASO MA2",
    desc: "BS6 compliant fully synthetic two-wheeler engine oil",
  },
];

const moreLinks = [
  { name: "Global Battery Directory", href: "/global-industry", icon: Globe2, badge: "100+ OEMs" },
  { name: "Battery Care & Blogs", href: "/blogs", icon: BookOpen },
  { name: "Manufacturing Gallery", href: "/gallery", icon: Factory },
  { name: "Vision & Roadmap 2030", href: "/vision", icon: Compass },
  { name: "Why Goodwin?", href: "/why-goodwin", icon: Award },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const pathname = usePathname();
  const settings = useGlobalSettings();
  const { itemCount, openCart } = useCart();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [customerName, setCustomerName] = useState<string | null>(null);

  useEffect(() => {
    const phone = localStorage.getItem("goodwin_customer_phone");
    const name = localStorage.getItem("goodwin_customer_name");
    if (phone) {
      setIsLoggedIn(true);
      if (name) setCustomerName(name);
    } else {
      setIsLoggedIn(false);
      setCustomerName(null);
    }
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Obsidian Top Utility Bar */}
      <div className="hidden lg:block bg-[#0B1215] text-slate-300 text-[11px] py-2 border-b border-white/10 relative z-50">
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-5">
            <a
              href="tel:9220404411"
              className="flex items-center gap-1.5 text-white hover:text-emerald-400 transition-colors font-medium"
            >
              <Phone size={12} className="text-emerald-400" />
              <span>
                Toll-Free Care:{" "}
                <strong className="font-mono font-bold tracking-tight text-white">92204 04411</strong>
              </span>
            </a>
            <span className="text-white/20">|</span>
            <div className="flex items-center gap-1.5 text-slate-400">
              <Zap size={12} className="text-[#F5B800]" />
              <span>ISO-Grade Calcium-Tin OEM Architecture</span>
            </div>
          </div>

          <div className="flex items-center gap-5 font-medium">
            <Link
              href="/warranty"
              className="flex items-center gap-1.5 text-slate-300 hover:text-emerald-400 transition-colors"
            >
              <ShieldCheck size={12} className="text-emerald-400" />
              <span>Instant Warranty Check</span>
            </Link>
            <span className="text-white/20">|</span>
            <Link
              href="/dealers"
              className="flex items-center gap-1.5 text-slate-300 hover:text-emerald-400 transition-colors"
            >
              <MapPin size={12} className="text-[#F5B800]" />
              <span>Dealer Locator</span>
            </Link>
            <span className="text-white/20">|</span>
            <Link
              href="/dealer/login"
              className="text-[#F5B800] hover:text-amber-300 font-bold transition-colors flex items-center gap-1"
            >
              <span>Dealer Portal</span>
              <ArrowRight size={11} />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Frosted Header */}
      <header
        className={clsx(
          "sticky top-0 left-0 w-full z-40 transition-all duration-300 ease-out border-b backdrop-blur-xl",
          isScrolled
            ? "bg-white/94 border-slate-200/90 shadow-lg shadow-slate-900/[0.04] py-2.5"
            : "bg-white/98 border-slate-100 py-3.5"
        )}
      >
        <div className="container flex items-center justify-between gap-4">
          {/* Brand Logo + Tirupati Tilak */}
          <Link href="/" className="flex items-center gap-2.5 z-50 group shrink-0">
            <Image
              src="/assets/logo/tilak.svg"
              alt="Tirupati Tilak"
              width={24}
              height={29}
              className="object-contain shrink-0"
              priority
            />
            <span className="h-6 w-px bg-slate-200" aria-hidden="true" />
            <Image
              src="/assets/logo/Goodwin.png"
              alt={settings?.company_name || "Goodwin Batteries"}
              width={138}
              height={44}
              className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6 2xl:gap-8 shrink-0">
            <ul className="flex items-center gap-6 2xl:gap-7">
              <li>
                <Link
                  href="/"
                  className={clsx(
                    "text-[13px] font-semibold tracking-wide transition-colors relative py-1.5",
                    pathname === "/" ? "text-[#00843D] font-bold" : "text-slate-700 hover:text-[#00843D]"
                  )}
                >
                  Home
                  {pathname === "/" && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-[#00843D] rounded-full"
                    />
                  )}
                </Link>
              </li>

              {/* Products Mega-Menu */}
              <li
                className="relative"
                onMouseEnter={() => setProductsDropdownOpen(true)}
                onMouseLeave={() => setProductsDropdownOpen(false)}
              >
                <Link
                  href="/products"
                  className={clsx(
                    "text-[13px] font-semibold tracking-wide transition-colors flex items-center gap-1 py-1.5",
                    pathname.startsWith("/products")
                      ? "text-[#00843D] font-bold"
                      : "text-slate-700 hover:text-[#00843D]"
                  )}
                >
                  Products
                  <ChevronDown
                    size={13}
                    className={clsx(
                      "transition-transform duration-200 text-slate-400",
                      productsDropdownOpen && "rotate-180 text-[#00843D]"
                    )}
                  />
                </Link>

                <AnimatePresence>
                  {productsDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: "easeOut" }}
                      className="absolute top-full -left-16 w-[440px] pt-3 z-50"
                    >
                      <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl shadow-slate-900/10 p-3 overflow-hidden">
                        <div className="flex items-center justify-between px-3 py-1.5 mb-1">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00843D]">
                            OEM Battery Lineup
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">30+ Models</span>
                        </div>
                        <div className="space-y-1">
                          {productCategories.map((cat) => {
                            const Icon = cat.icon;
                            return (
                              <Link
                                key={cat.name}
                                href={cat.href}
                                className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/80 transition-all group"
                                onClick={() => setProductsDropdownOpen(false)}
                              >
                                <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-100 text-[#00843D] flex items-center justify-center shrink-0 group-hover:bg-[#00843D] group-hover:text-white transition-colors">
                                  <Icon size={17} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-[13px] font-bold text-slate-900 group-hover:text-[#00843D] transition-colors">
                                      {cat.name}
                                    </span>
                                    <span className="text-[10px] font-mono text-slate-400 shrink-0">
                                      {cat.spec}
                                    </span>
                                  </div>
                                  <div className="text-[11px] text-slate-500 leading-snug mt-0.5">
                                    {cat.desc}
                                  </div>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                        <div className="mt-2.5 pt-2.5 border-t border-slate-100 px-3 py-1 flex justify-between items-center text-xs bg-slate-50/70 -mx-3 -mb-3 px-5 py-3">
                          <Link
                            href="/products"
                            className="font-bold text-[#00843D] hover:text-[#00662F] flex items-center gap-1"
                            onClick={() => setProductsDropdownOpen(false)}
                          >
                            View Full Catalogue <ArrowRight size={12} />
                          </Link>
                          <Link
                            href="/upcoming-products"
                            className="font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1"
                            onClick={() => setProductsDropdownOpen(false)}
                          >
                            <Sparkles size={11} /> Upcoming R&amp;D
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              <li>
                <Link
                  href="/battery-finder"
                  className={clsx(
                    "text-[13px] font-medium tracking-normal transition-colors py-1.5",
                    pathname === "/battery-finder"
                      ? "text-[#00843D] font-semibold"
                      : "text-slate-700 hover:text-[#00843D]"
                  )}
                >
                  Battery Finder
                </Link>
              </li>

              <li>
                <Link
                  href="/dealers"
                  className={clsx(
                    "text-[13px] font-semibold tracking-wide transition-colors py-1.5",
                    pathname === "/dealers"
                      ? "text-[#00843D] font-bold"
                      : "text-slate-700 hover:text-[#00843D]"
                  )}
                >
                  Dealers
                </Link>
              </li>

              <li>
                <Link
                  href="/about"
                  className={clsx(
                    "text-[13px] font-semibold tracking-wide transition-colors py-1.5",
                    pathname === "/about"
                      ? "text-[#00843D] font-bold"
                      : "text-slate-700 hover:text-[#00843D]"
                  )}
                >
                  About
                </Link>
              </li>

              {/* More Dropdown */}
              <li
                className="relative"
                onMouseEnter={() => setMoreDropdownOpen(true)}
                onMouseLeave={() => setMoreDropdownOpen(false)}
              >
                <button
                  type="button"
                  className={clsx(
                    "text-[13px] font-semibold tracking-wide transition-colors flex items-center gap-1 py-1.5 cursor-pointer",
                    pathname.startsWith("/blogs") ||
                      pathname === "/gallery" ||
                      pathname === "/vision" ||
                      pathname === "/why-goodwin" ||
                      pathname === "/global-industry"
                      ? "text-[#00843D] font-bold"
                      : "text-slate-700 hover:text-[#00843D]"
                  )}
                >
                  Resources
                  <ChevronDown
                    size={13}
                    className={clsx(
                      "transition-transform duration-200 text-slate-400",
                      moreDropdownOpen && "rotate-180 text-[#00843D]"
                    )}
                  />
                </button>

                <AnimatePresence>
                  {moreDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full right-0 w-72 pt-3 z-50"
                    >
                      <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl shadow-slate-900/10 p-2">
                        {moreLinks.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl hover:bg-slate-50 text-xs font-bold text-slate-800 hover:text-[#00843D] transition-colors group"
                              onClick={() => setMoreDropdownOpen(false)}
                            >
                              <span className="flex items-center gap-2.5">
                                <Icon size={15} className="text-slate-400 group-hover:text-[#00843D] transition-colors" />
                                <span>{item.name}</span>
                              </span>
                              {item.badge && (
                                <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-50 text-[#00843D] border border-emerald-200">
                                  {item.badge}
                                </span>
                              )}
                            </Link>
                          );
                        })}
                        <div className="mt-1.5 pt-1.5 border-t border-slate-100">
                          <Link
                            href="/dealer-distributor"
                            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-emerald-50/70 hover:bg-emerald-50 text-xs font-bold text-[#00843D] transition-colors"
                            onClick={() => setMoreDropdownOpen(false)}
                          >
                            <Briefcase size={15} />
                            <span>Become a Dealer Partner</span>
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            </ul>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden xl:flex items-center gap-2.5 shrink-0">
            <Link
              href={isLoggedIn ? "/account/orders" : "/account/login"}
              className={clsx(
                "flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl transition-all border shrink-0",
                isLoggedIn
                  ? "bg-emerald-50 text-[#00843D] border-emerald-200 hover:bg-emerald-100"
                  : "bg-slate-50 text-slate-800 border-slate-200 hover:border-[#00843D] hover:text-[#00843D]"
              )}
              title={isLoggedIn ? "View My Orders & Account" : "Customer Login with Mobile OTP"}
            >
              <User size={14} className={isLoggedIn ? "text-[#00843D]" : "text-slate-600"} />
              <span>{isLoggedIn ? (customerName ? `Hi, ${customerName.split(" ")[0]}` : "Account") : "Login"}</span>
            </Link>

            <Link
              href="/account/orders"
              className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-[#00843D] border border-slate-200 hover:border-[#00843D] px-3 py-2 rounded-xl transition-all bg-white shrink-0"
              title="Track orders & GST invoices"
            >
              <Truck size={14} className="text-[#00843D]" />
              <span>Orders</span>
            </Link>

            <button
              onClick={openCart}
              className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-800 hover:text-[#00843D] transition-colors border border-slate-200 hover:border-emerald-300 flex items-center justify-center group shrink-0 cursor-pointer"
              aria-label="View Cart"
            >
              <ShoppingBag size={17} className="transition-transform group-hover:scale-105" />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#00843D] text-white text-[10px] font-mono font-bold rounded-full flex items-center justify-center shadow-md">
                  {itemCount}
                </span>
              )}
            </button>

            <Link
              href="/battery-finder"
              className="text-xs font-bold uppercase tracking-wider bg-[#0B1215] hover:bg-[#00843D] text-white px-4 2xl:px-5 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md transition-all active:scale-[0.98] shrink-0"
            >
              <BatteryCharging size={15} className="text-emerald-400" />
              <span>Find Battery</span>
            </Link>
          </div>

          {/* Mobile & Tablet Right Controls */}
          <div className="flex items-center gap-2 xl:hidden shrink-0">
            <Link
              href={isLoggedIn ? "/account/orders" : "/account/login"}
              className={clsx(
                "flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-xl border transition-colors",
                isLoggedIn
                  ? "bg-emerald-50 text-[#00843D] border-emerald-200"
                  : "bg-slate-50 text-slate-800 hover:text-[#00843D] border-slate-200"
              )}
            >
              <User size={14} className="text-[#00843D]" />
              <span>{isLoggedIn ? "Account" : "Login"}</span>
            </Link>

            <button
              onClick={openCart}
              className="relative p-2 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-800 hover:text-[#00843D] transition-colors border border-slate-200"
              aria-label="View Cart"
            >
              <ShoppingBag size={19} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#00843D] text-white text-[10px] font-mono font-bold rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            <button
              className="z-50 text-slate-800 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors focus-visible:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-0 z-30 bg-[#0B1215] text-white xl:hidden flex flex-col pt-24 pb-8 px-6 overflow-y-auto"
          >
            {/* Account & Helpline Card */}
            <div className="mb-6 p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-400">
                  24/7 Care Helpline
                </div>
                <a href="tel:9220404411" className="text-lg font-mono font-bold text-white">
                  92204 04411
                </a>
              </div>
              <Link
                href="/warranty"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-[#00843D] text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5"
              >
                <ShieldCheck size={14} /> Warranty
              </Link>
            </div>

            <nav className="flex flex-col gap-1 flex-1">
              {[
                { name: "Home", href: "/" },
                { name: "Products & Catalogue", href: "/products" },
                { name: "Vehicle Battery Finder", href: "/battery-finder" },
                { name: "Global Battery Directory", href: "/global-industry" },
                { name: "Locate Authorized Dealer", href: "/dealers" },
                { name: "Check Warranty Status", href: "/warranty" },
                { name: "Customer Login & Orders", href: "/account/login" },
                { name: "Upcoming Innovations", href: "/upcoming-products" },
                { name: "Manufacturing Gallery", href: "/gallery" },
                { name: "Blogs & Technical Care", href: "/blogs" },
                { name: "Vision & Mission 2030", href: "/vision" },
                { name: "About Goodwin", href: "/about" },
                { name: "Support & Contact", href: "/support" },
                { name: "Dealer Portal", href: "/dealer/login" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "text-base font-heading font-bold py-2.5 border-b border-white/10 flex items-center justify-between transition-colors",
                    pathname === link.href ? "text-emerald-400" : "text-slate-200 hover:text-emerald-400"
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{link.name}</span>
                  <ArrowRight size={14} className="text-white/30" />
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-3 mt-6 pt-4 border-t border-white/10">
              <Link
                href="/battery-finder"
                className="w-full py-3.5 bg-[#00843D] text-white text-center rounded-xl font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <BatteryCharging size={18} />
                Find Your Battery
              </Link>
              <Link
                href="/dealer-distributor"
                className="w-full py-3 border border-white/20 text-white text-center rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-white/5"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Briefcase size={15} className="text-emerald-400" />
                Become a Dealer / Distributor
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
