"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Battery,
  Bike,
  Search,
  Phone,
  Info,
  RotateCcw,
  Download,
  CheckCircle2,
  Zap,
  ShieldCheck,
  ShoppingCart,
  MapPin,
  Share2,
  Check,
  X,
  ChevronRight,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Cpu,
  Ruler,
  Weight,
  PlugZap,
  PhoneCall,
  Loader2,
  ArrowRight,
  BadgeCheck,
} from "lucide-react";
import clsx from "clsx";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useGlobalSettings } from "@/components/GlobalSettingsProvider";
import { useCart } from "@/context/CartContext";
import { getProductPricing, formatINR } from "@/lib/pricing";
import type { Product } from "@/types";

import vehicleFitmentsRaw from "@/data/vehicleFitments.json";
import goodwinProductsRaw from "@/data/goodwinProducts.json";

interface FitmentRecord {
  id: string;
  type: string;
  brand: string;
  model: string;
  variant: string;
  fuel: string;
  yearFrom: number;
  yearTo: number;
  batteryModel: string | null;
  batteryProductId: string | null;
  verificationStatus: string;
  source?: string;
  notes?: string;
}

const vehicleFitments = vehicleFitmentsRaw as FitmentRecord[];
const goodwinProducts = goodwinProductsRaw as unknown as Product[];

export interface VehicleFinderProps {
  initialType?: string;
  initialQuery?: string;
  initialBrand?: string;
  initialModel?: string;
  initialVariant?: string;
  compact?: boolean;
}

const TYPE_ALIAS_MAP: Record<string, string> = {
  "two-wheelers": "Motorcycle",
  "two-wheeler": "Motorcycle",
  motorcycle: "Motorcycle",
  bike: "Motorcycle",
  scooter: "Scooter",
  scooters: "Scooter",
  "inverter-batteries": "Inverter & Solar",
  inverter: "Inverter & Solar",
  solar: "Inverter & Solar",
  ups: "UPS & Agro Equipment",
  agro: "UPS & Agro Equipment",
  vrla: "UPS & Agro Equipment",
};

const POPULAR_SHORTCUTS = [
  { label: "Honda Activa", brand: "Honda", model: "Activa" },
  { label: "Hero Splendor+", brand: "Hero", model: "Splendor+" },
  { label: "Bajaj Pulsar 150", brand: "Bajaj", model: "Pulsar 150" },
  { label: "RE Classic 350", brand: "Royal Enfield", model: "Classic 350" },
  { label: "TVS Apache RTR 160", brand: "TVS", model: "Apache RTR 160" },
  { label: "Yamaha R15", brand: "Yamaha", model: "YZF R 15 V3" },
  { label: "Home Inverter 150Ah", brand: "Luminous", model: "Eco Volt / Zelio 900VA-1100VA" },
  { label: "Agro Sprayer 12V", brand: "Agro Sprayer", model: "16L / 18L Battery Knapsack Sprayer" },
];

const TYPE_ORDER = ["Motorcycle", "Scooter", "Inverter & Solar", "UPS & Agro Equipment"];

function slugify(str: string) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function findProductForFitment(fitment: FitmentRecord | null): Product | null {
  if (!fitment) return null;

  if (fitment.batteryProductId) {
    const byId = goodwinProducts.find((p) => p.id === fitment.batteryProductId);
    if (byId) return byId;
    const bySlug = goodwinProducts.find((p) => p.slug === fitment.batteryProductId);
    if (bySlug) return bySlug;
  }

  if (fitment.batteryModel) {
    const cleanModel = fitment.batteryModel.trim().toLowerCase();
    const cleanAlpha = cleanModel.replace(/[^a-z0-9]/gi, "");

    const byName = goodwinProducts.find((p) => {
      const pName = p.name.toLowerCase();
      return pName === cleanModel || pName.startsWith(cleanModel) || pName.includes(cleanModel);
    });
    if (byName) return byName;

    const bySlug = goodwinProducts.find((p) => {
      const pAlpha = p.slug.toLowerCase().replace(/[^a-z0-9]/gi, "");
      return pAlpha === cleanAlpha || pAlpha.includes(cleanAlpha) || cleanAlpha.includes(pAlpha);
    });
    if (bySlug) return bySlug;
  }

  return null;
}

function getWarrantyVariantsForProduct(baseProd: Product | null): Product[] {
  if (!baseProd) return [];
  const baseCodeMatch = baseProd.name.match(/^(GW-[A-Z0-9.]+)/i);
  if (!baseCodeMatch) return [baseProd];
  const baseCode = baseCodeMatch[1].toLowerCase();

  const matches = goodwinProducts.filter((p) => {
    const lowerName = p.name.toLowerCase();
    return (
      lowerName.startsWith(baseCode + " ") ||
      lowerName === baseCode ||
      lowerName.startsWith(baseCode + "(")
    );
  });

  // Sort by highest warranty months first (48M -> 18M -> 12M)
  const extractMonths = (p: Product) => {
    const m = (p.warranty || "").match(/(\d+)/);
    return m ? parseInt(m[1], 10) : 0;
  };

  const unique = Array.from(new Map(matches.map((m) => [m.id, m])).values());
  unique.sort((a, b) => extractMonths(b) - extractMonths(a));
  return unique.length > 0 ? unique : [baseProd];
}

function getWarrantyBadgeCopy(warranty?: string) {
  const m = parseInt((warranty || "").replace(/\D/g, ""), 10) || 12;
  if (m >= 72) return { tier: "JUMBO PRO", split: "36M Free + 36M Pro-Rata" };
  if (m >= 48) return { tier: "PRO SERIES", split: "24M Free + 24M Pro-Rata" };
  if (m >= 18) return { tier: "PLUS SERIES", split: "18M Free Replacement" };
  if (m >= 12) return { tier: "GO SERIES", split: "12M Free Replacement" };
  return { tier: "STANDARD", split: `${m}M Replacement Warranty` };
}

export default function VehicleFinder({
  initialType,
  initialQuery,
  initialBrand,
  initialModel,
  initialVariant,
}: VehicleFinderProps) {
  const settings = useGlobalSettings();
  const router = useRouter();
  const { addToCart, checkPincode, pincodeStatus } = useCart();

  // Compute initial hydrated fitment synchronously for zero flash / zero effect cascade
  const initialHydration = useMemo(() => {
    const presentTypes = Array.from(new Set(vehicleFitments.map((f) => f.type)));
    let type = "Motorcycle";
    if (initialType) {
      const normalized = TYPE_ALIAS_MAP[initialType.toLowerCase().trim()] || initialType;
      if (presentTypes.includes(normalized)) type = normalized;
    }

    if (initialBrand) {
      const bLower = initialBrand.toLowerCase().trim();
      const mLower = (initialModel || "").toLowerCase().trim();
      const vLower = (initialVariant || "").toLowerCase().trim();

      const found =
        vehicleFitments.find(
          (f) =>
            f.brand.toLowerCase() === bLower &&
            (!mLower || f.model.toLowerCase().includes(mLower)) &&
            (!vLower || f.variant.toLowerCase().includes(vLower))
        ) || vehicleFitments.find((f) => f.brand.toLowerCase().includes(bLower));

      if (found) {
        const prod = mLower ? findProductForFitment(found) : null;
        return {
          type: found.type,
          brand: found.brand,
          model: mLower ? found.model : "",
          variant: mLower ? found.variant : "",
          fuel: mLower ? found.fuel : "",
          matchedFitment: mLower ? found : null,
          recommendedProduct: prod,
          warrantyVariants: prod ? getWarrantyVariantsForProduct(prod) : [],
          showResults: Boolean(mLower),
        };
      }
    }

    return {
      type,
      brand: "",
      model: "",
      variant: "",
      fuel: "",
      matchedFitment: null as FitmentRecord | null,
      recommendedProduct: null as Product | null,
      warrantyVariants: [] as Product[],
      showResults: false,
    };
  }, [initialType, initialBrand, initialModel, initialVariant]);

  // Core selection state
  const [selectedType, setSelectedType] = useState<string>(initialHydration.type);
  const [selectedBrand, setSelectedBrand] = useState<string>(initialHydration.brand);
  const [selectedModel, setSelectedModel] = useState<string>(initialHydration.model);
  const [selectedVariant, setSelectedVariant] = useState<string>(initialHydration.variant);
  const [selectedFuel, setSelectedFuel] = useState<string>(initialHydration.fuel);
  const [selectedYear, setSelectedYear] = useState<string>("2025");

  // Search state
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery || "");
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [activeSearchIdx, setActiveSearchIdx] = useState<number>(0);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Result state
  const [matchedFitment, setMatchedFitment] = useState<FitmentRecord | null>(
    initialHydration.matchedFitment
  );
  const [recommendedProduct, setRecommendedProduct] = useState<Product | null>(
    initialHydration.recommendedProduct
  );
  const [warrantyVariants, setWarrantyVariants] = useState<Product[]>(
    initialHydration.warrantyVariants
  );
  const [showResults, setShowResults] = useState<boolean>(initialHydration.showResults);

  // Utility UI state
  const [pinInput, setPinInput] = useState<string>("");
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [showCallbackForm, setShowCallbackForm] = useState<boolean>(false);
  const [callbackForm, setCallbackForm] = useState({
    name: "",
    phone: "",
    city: "",
    pincode: "",
  });
  const [callbackLoading, setCallbackLoading] = useState<boolean>(false);
  const [callbackSuccess, setCallbackSuccess] = useState<string | null>(null);
  const [callbackError, setCallbackError] = useState<string | null>(null);

  // Available types ordered cleanly
  const availableTypes = useMemo(() => {
    const present = Array.from(new Set(vehicleFitments.map((f) => f.type)));
    return [
      ...TYPE_ORDER.filter((t) => present.includes(t)),
      ...present.filter((t) => !TYPE_ORDER.includes(t)).sort(),
    ];
  }, []);

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const f of vehicleFitments) {
      counts[f.type] = (counts[f.type] || 0) + 1;
    }
    return counts;
  }, []);

  // Cascading lists derived synchronously (zero artificial delay!)
  const availableBrands = useMemo(() => {
    return Array.from(
      new Set(vehicleFitments.filter((f) => f.type === selectedType).map((f) => f.brand))
    ).sort();
  }, [selectedType]);

  const availableModels = useMemo(() => {
    if (!selectedBrand) return [];
    return Array.from(
      new Set(
        vehicleFitments
          .filter((f) => f.type === selectedType && f.brand === selectedBrand)
          .map((f) => f.model)
      )
    ).sort();
  }, [selectedType, selectedBrand]);

  const availableVariants = useMemo(() => {
    if (!selectedBrand || !selectedModel) return [];
    return Array.from(
      new Set(
        vehicleFitments
          .filter(
            (f) =>
              f.type === selectedType &&
              f.brand === selectedBrand &&
              f.model === selectedModel
          )
          .map((f) => f.variant)
      )
    ).sort();
  }, [selectedType, selectedBrand, selectedModel]);

  const availableFuels = useMemo(() => {
    if (!selectedBrand || !selectedModel) return [];
    return Array.from(
      new Set(
        vehicleFitments
          .filter(
            (f) =>
              f.type === selectedType &&
              f.brand === selectedBrand &&
              f.model === selectedModel &&
              (!selectedVariant || f.variant === selectedVariant)
          )
          .map((f) => f.fuel)
      )
    ).sort();
  }, [selectedType, selectedBrand, selectedModel, selectedVariant]);

  const availableYears = useMemo(() => {
    const rows = vehicleFitments.filter(
      (f) =>
        f.type === selectedType &&
        f.brand === selectedBrand &&
        f.model === selectedModel &&
        (!selectedVariant || f.variant === selectedVariant)
    );
    const minY = rows.length ? Math.min(...rows.map((r) => r.yearFrom || 2010)) : 2010;
    const maxY = rows.length ? Math.max(...rows.map((r) => r.yearTo || 2026)) : 2026;
    const list: string[] = [];
    for (let y = maxY; y >= minY; y--) list.push(String(y));
    return list;
  }, [selectedType, selectedBrand, selectedModel, selectedVariant]);

  // Execute match resolution
  const resolveMatch = useCallback(
    (
      type: string,
      brand: string,
      model: string,
      variant?: string,
      fuel?: string,
      scrollIntoView = false
    ) => {
      if (!brand || !model) return;
      const match =
        vehicleFitments.find(
          (f) =>
            f.type === type &&
            f.brand.toLowerCase() === brand.toLowerCase() &&
            f.model.toLowerCase() === model.toLowerCase() &&
            (!variant || f.variant.toLowerCase() === variant.toLowerCase()) &&
            (!fuel || f.fuel.toLowerCase() === fuel.toLowerCase())
        ) ||
        vehicleFitments.find(
          (f) =>
            f.brand.toLowerCase() === brand.toLowerCase() &&
            f.model.toLowerCase() === model.toLowerCase()
        ) ||
        null;

      const prod = findProductForFitment(match);
      const variants = getWarrantyVariantsForProduct(prod);

      setMatchedFitment(match);
      setRecommendedProduct(prod);
      setWarrantyVariants(variants);
      setShowResults(true);
      setCallbackSuccess(null);
      setCallbackError(null);

      if (scrollIntoView) {
        setTimeout(() => {
          resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 120);
      }
    },
    []
  );

  // Fuzzy multi-token search across brand, model, variant, and battery model
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const tokens = q.split(/\s+/).filter(Boolean);

    const scored: { fitment: FitmentRecord; score: number }[] = [];
    const seen = new Set<string>();

    for (const f of vehicleFitments) {
      const haystack = `${f.brand} ${f.model} ${f.variant} ${f.batteryModel || ""} ${f.type}`.toLowerCase();
      if (!tokens.every((t) => haystack.includes(t))) continue;

      const dedupeKey = `${f.type}|${f.brand}|${f.model}|${f.variant}`.toLowerCase();
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);

      let score = 0;
      const fullName = `${f.brand} ${f.model}`.toLowerCase();
      if (fullName.startsWith(q)) score += 100;
      else if (f.model.toLowerCase().startsWith(q)) score += 80;
      else if (f.brand.toLowerCase().startsWith(q)) score += 60;
      else if ((f.batteryModel || "").toLowerCase().includes(q)) score += 50;
      else score += 20;

      scored.push({ fitment: f, score });
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 12).map((s) => s.fitment);
  }, [searchQuery]);

  // Close search dropdown on outside click
  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  // Handlers
  const handleTypeChange = (type: string) => {
    setSelectedType(type);
    setSelectedBrand("");
    setSelectedModel("");
    setSelectedVariant("");
    setSelectedFuel("");
    setShowResults(false);
    setMatchedFitment(null);
    setRecommendedProduct(null);
  };

  const handleBrandChange = (brand: string) => {
    setSelectedBrand(brand);
    setSelectedModel("");
    setSelectedVariant("");
    setSelectedFuel("");
    setShowResults(false);
  };

  const handleModelChange = (model: string) => {
    setSelectedModel(model);
    const matching = vehicleFitments.filter(
      (f) => f.type === selectedType && f.brand === selectedBrand && f.model === model
    );
    const uniqVariants = Array.from(new Set(matching.map((m) => m.variant))).sort();
    const uniqFuels = Array.from(new Set(matching.map((m) => m.fuel))).sort();

    if (uniqVariants.length === 1) {
      const onlyVariant = uniqVariants[0];
      const onlyFuel = uniqFuels[0] || "Petrol";
      setSelectedVariant(onlyVariant);
      setSelectedFuel(onlyFuel);
      // Auto-skip redundant single-variant step & show match instantly!
      resolveMatch(selectedType, selectedBrand, model, onlyVariant, onlyFuel, true);
    } else {
      setSelectedVariant("");
      setSelectedFuel(uniqFuels.length === 1 ? uniqFuels[0] : "");
      setShowResults(false);
    }
  };

  const handleVariantChange = (variant: string) => {
    setSelectedVariant(variant);
    const matching = vehicleFitments.filter(
      (f) =>
        f.type === selectedType &&
        f.brand === selectedBrand &&
        f.model === selectedModel &&
        f.variant === variant
    );
    const uniqFuels = Array.from(new Set(matching.map((m) => m.fuel))).sort();
    const fuel = uniqFuels[0] || "Petrol";
    setSelectedFuel(fuel);
    resolveMatch(selectedType, selectedBrand, selectedModel, variant, fuel, true);
  };

  const handleSelectSearchFitment = (f: FitmentRecord) => {
    setSearchQuery(`${f.brand} ${f.model}`);
    setSearchOpen(false);
    setSelectedType(f.type);
    setSelectedBrand(f.brand);
    setSelectedModel(f.model);
    setSelectedVariant(f.variant);
    setSelectedFuel(f.fuel);
    resolveMatch(f.type, f.brand, f.model, f.variant, f.fuel, true);
  };

  const handleQuickPick = (brand: string, model: string) => {
    const found =
      vehicleFitments.find(
        (f) =>
          f.brand.toLowerCase() === brand.toLowerCase() &&
          f.model.toLowerCase() === model.toLowerCase()
      ) ||
      vehicleFitments.find(
        (f) =>
          f.brand.toLowerCase() === brand.toLowerCase() &&
          f.model.toLowerCase().includes(model.toLowerCase())
      );
    if (found) {
      handleSelectSearchFitment(found);
    }
  };

  const resetFinder = () => {
    setSelectedBrand("");
    setSelectedModel("");
    setSelectedVariant("");
    setSelectedFuel("");
    setSearchQuery("");
    setSearchOpen(false);
    setShowResults(false);
    setMatchedFitment(null);
    setRecommendedProduct(null);
    setWarrantyVariants([]);
    setShowCallbackForm(false);
    setCallbackSuccess(null);
  };

  const handleShareMatch = async () => {
    if (!selectedBrand || !selectedModel) return;
    const shareUrl = `${window.location.origin}/battery-finder/${slugify(selectedBrand)}/${slugify(selectedModel)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleBuyNow = (product: Product) => {
    addToCart(product, 1);
    router.push("/checkout");
  };

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCallbackLoading(true);
    setCallbackError(null);
    setCallbackSuccess(null);

    try {
      const res = await fetch("/api/battery-finder/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: callbackForm.name,
          phone: callbackForm.phone,
          city: callbackForm.city,
          pincode: callbackForm.pincode,
          vehicle_type: selectedType,
          brand: selectedBrand,
          model: selectedModel,
          variant: selectedVariant,
          fuel: selectedFuel,
          year: selectedYear,
          recommended_product_id: recommendedProduct?.id || null,
          recommended_product_name: recommendedProduct?.name || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not submit request.");
      }
      setCallbackSuccess(
        `Request #${data.enquiryId} confirmed! Our fitment specialist will contact you shortly.`
      );
      setCallbackForm({ name: "", phone: "", city: "", pincode: "" });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to submit callback request.";
      setCallbackError(msg);
    } finally {
      setCallbackLoading(false);
    }
  };

  const getIconForType = (typeName: string) => {
    if (typeName.includes("Scooter")) return <Bike size={18} />;
    if (typeName.includes("Motorcycle")) return <Bike size={18} />;
    if (typeName.includes("Inverter") || typeName.includes("Solar")) return <Sun size={18} />;
    if (typeName.includes("UPS") || typeName.includes("Agro")) return <Cpu size={18} />;
    return <Battery size={18} />;
  };

  const pricing = recommendedProduct ? getProductPricing(recommendedProduct) : null;
  const warrantyInfo = recommendedProduct
    ? getWarrantyBadgeCopy(recommendedProduct.warranty)
    : null;

  const whatsappMessage = encodeURIComponent(
    `Hello Goodwin Batteries,\n\nI used the Instant Match Battery Finder for:\n` +
      `Category: ${selectedType}\n` +
      `Vehicle / Equipment: ${selectedBrand} ${selectedModel}\n` +
      `Variant: ${selectedVariant || "Standard"}\n` +
      `Fuel: ${selectedFuel || "N/A"} | Year: ${selectedYear}\n\n` +
      (recommendedProduct && pricing
        ? `Matched Goodwin Battery: ${recommendedProduct.name}\nSpecs: ${recommendedProduct.voltage} / ${recommendedProduct.ah} • Warranty: ${recommendedProduct.warranty}\nOnline Offer Price: ${formatINR(pricing.price)}\n\nPlease confirm dealer stock & doorstep delivery.`
        : `This vehicle requires custom EV / OEM verification. Please help me with the exact compatible battery.`)
  );
  const whatsappUrl = `https://wa.me/${settings?.whatsapp_main || "919667724411"}?text=${whatsappMessage}`;

  // Keyboard navigation for search dropdown
  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!searchOpen || searchResults.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveSearchIdx((prev) => (prev + 1) % searchResults.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveSearchIdx((prev) => (prev - 1 + searchResults.length) % searchResults.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = searchResults[activeSearchIdx] || searchResults[0];
      if (target) handleSelectSearchFitment(target);
    } else if (e.key === "Escape") {
      setSearchOpen(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/70 border border-slate-200/90 overflow-hidden flex flex-col relative text-slate-900">
      {/* TOP BAR: Amaron-Grade Instant Match Header + Smart Search */}
      <div className="bg-gradient-to-r from-slate-900 via-[#0a291a] to-slate-900 text-white p-6 md:p-8 relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-[#00843D]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 w-48 h-48 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-black tracking-widest text-emerald-300 uppercase mb-1.5 bg-white/10 px-3 py-1 rounded-full border border-white/10">
              <Zap size={13} className="text-amber-400" /> Instant Match Engine • OEM Verified
            </div>
            <h3 className="text-2xl sm:text-3xl font-heading font-black tracking-tight text-white uppercase">
              Goodwin Battery Finder
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-xl">
              Match your exact battery in 3 seconds across 575+ Indian bikes, scooters, home inverters, UPS &amp; agro equipment.
            </p>
          </div>

          {/* Instant Smart Search Input */}
          <div ref={searchContainerRef} className="relative w-full lg:w-96">
            <div className="relative">
              <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Quick search: Activa, Pulsar 150, Classic 350, TZ4LB..."
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveSearchIdx(0);
                  setSearchOpen(true);
                }}
                onKeyDown={handleSearchKeyDown}
                aria-label="Search vehicle make, model, or battery code"
                className="w-full bg-white text-slate-900 placeholder:text-slate-400 border border-white/20 rounded-2xl py-3.5 pl-11 pr-10 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-xs sm:text-sm font-medium shadow-xl transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSearchOpen(false);
                  }}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 rounded-full"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <AnimatePresence>
              {searchOpen && searchQuery.trim().length >= 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute top-full mt-2 w-full bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden max-h-80 overflow-y-auto z-50 text-slate-900"
                >
                  {searchResults.length > 0 ? (
                    <>
                      <div className="px-4 py-2 bg-slate-50 border-b border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-500 flex justify-between">
                        <span>Instant Matches ({searchResults.length})</span>
                        <span>↑↓ Navigate • Enter Select</span>
                      </div>
                      {searchResults.map((res, idx) => (
                        <button
                          key={res.id}
                          type="button"
                          onClick={() => handleSelectSearchFitment(res)}
                          onMouseEnter={() => setActiveSearchIdx(idx)}
                          className={clsx(
                            "w-full text-left px-4 py-3 border-b border-slate-100 transition-colors flex items-center justify-between gap-2",
                            idx === activeSearchIdx ? "bg-emerald-50" : "hover:bg-slate-50"
                          )}
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 truncate">
                              {res.brand} {res.model}
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">
                              {res.variant} • {res.batteryModel || "EV Custom Check"}
                            </div>
                          </div>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-[#00843D] uppercase font-black shrink-0">
                            {res.type}
                          </span>
                        </button>
                      ))}
                    </>
                  ) : (
                    <div className="p-5 text-center">
                      <p className="text-slate-600 text-xs font-semibold mb-2">
                        No direct match for &ldquo;{searchQuery}&rdquo;
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          setShowCallbackForm(true);
                        }}
                        className="text-xs font-bold text-[#00843D] hover:underline"
                      >
                        Request instant expert verification &rarr;
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* CATEGORY TABS (Amaron-Style Segment Switcher) */}
        <div className="relative z-10 mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {availableTypes.map((vt) => {
            const active = selectedType === vt;
            return (
              <button
                key={vt}
                type="button"
                onClick={() => handleTypeChange(vt)}
                className={clsx(
                  "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap shrink-0 border",
                  active
                    ? "bg-[#00843D] text-white border-emerald-400 shadow-lg shadow-emerald-900/40"
                    : "bg-white/10 text-slate-200 border-white/10 hover:bg-white/20"
                )}
              >
                {getIconForType(vt)}
                <span>{vt}</span>
                <span
                  className={clsx(
                    "text-[10px] px-1.5 py-0.5 rounded-md font-bold",
                    active ? "bg-white/20 text-white" : "bg-black/25 text-slate-300"
                  )}
                >
                  {typeCounts[vt] || 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* AMARON-STYLE HORIZONTAL CASCADE SELECTOR BAR */}
      <div className="bg-slate-50 border-b border-slate-200 p-5 md:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
          {/* 1. Make / Brand */}
          <div className="lg:col-span-3">
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1.5">
              1. Select Make / Brand
            </label>
            <select
              value={selectedBrand}
              onChange={(e) => handleBrandChange(e.target.value)}
              className="w-full bg-white border border-slate-300 hover:border-[#00843D] focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20 rounded-xl px-3.5 py-3 text-sm font-bold text-slate-900 focus:outline-none transition-all shadow-xs"
            >
              <option value="">Choose Brand ({availableBrands.length})</option>
              {availableBrands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Model */}
          <div className="lg:col-span-3">
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1.5">
              2. Select Model
            </label>
            <select
              value={selectedModel}
              disabled={!selectedBrand}
              onChange={(e) => handleModelChange(e.target.value)}
              className="w-full bg-white disabled:bg-slate-100 disabled:text-slate-400 border border-slate-300 hover:border-[#00843D] focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20 rounded-xl px-3.5 py-3 text-sm font-bold text-slate-900 focus:outline-none transition-all shadow-xs"
            >
              <option value="">
                {selectedBrand ? `Choose Model (${availableModels.length})` : "Select Brand First"}
              </option>
              {availableModels.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          {/* 3. Variant */}
          <div className="lg:col-span-3">
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1.5">
              3. Variant / Start Type
            </label>
            <select
              value={selectedVariant}
              disabled={!selectedModel}
              onChange={(e) => handleVariantChange(e.target.value)}
              className="w-full bg-white disabled:bg-slate-100 disabled:text-slate-400 border border-slate-300 hover:border-[#00843D] focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20 rounded-xl px-3.5 py-3 text-sm font-bold text-slate-900 focus:outline-none transition-all shadow-xs"
            >
              <option value="">
                {selectedModel
                  ? `Choose Variant (${availableVariants.length})`
                  : "Select Model First"}
              </option>
              {availableVariants.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Fuel / Year / Find CTA */}
          <div className="lg:col-span-3 flex gap-2">
            <button
              type="button"
              disabled={!selectedBrand || !selectedModel}
              onClick={() =>
                resolveMatch(
                  selectedType,
                  selectedBrand,
                  selectedModel,
                  selectedVariant || availableVariants[0],
                  selectedFuel || availableFuels[0],
                  true
                )
              }
              className="flex-1 bg-[#00843D] hover:bg-[#006830] disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-black text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl transition-all shadow-md shadow-emerald-700/20 flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              <Zap size={15} /> Find Battery
            </button>
            {(selectedBrand || showResults) && (
              <button
                type="button"
                onClick={resetFinder}
                title="Reset Finder"
                className="px-3.5 py-3 rounded-xl bg-white border border-slate-300 hover:border-slate-500 text-slate-600 hover:text-slate-900 transition-colors"
              >
                <RotateCcw size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Optional Fuel & Year Refinement Strip (shown once model is picked) */}
        {selectedModel && (availableFuels.length > 1 || availableYears.length > 1) && (
          <div className="mt-3 pt-3 border-t border-slate-200/80 flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-slate-500">
              <SlidersHorizontal size={12} /> Refine:
            </span>
            {availableFuels.length > 0 && (
              <div className="flex items-center gap-1.5">
                <span className="text-slate-500 font-semibold">Fuel:</span>
                {availableFuels.map((fl) => (
                  <button
                    key={fl}
                    type="button"
                    onClick={() => {
                      setSelectedFuel(fl);
                      resolveMatch(selectedType, selectedBrand, selectedModel, selectedVariant, fl, false);
                    }}
                    className={clsx(
                      "px-2.5 py-1 rounded-lg font-bold border transition-all",
                      selectedFuel === fl
                        ? "bg-emerald-50 border-[#00843D] text-[#00843D]"
                        : "bg-white border-slate-200 text-slate-600 hover:border-slate-400"
                    )}
                  >
                    {fl}
                  </button>
                ))}
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <span className="text-slate-500 font-semibold">Year:</span>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#00843D]"
              >
                {availableYears.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* POPULAR VEHICLES QUICK-PICK CHIPS */}
        <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 shrink-0 flex items-center gap-1">
            <Sparkles size={12} className="text-amber-500" /> Popular:
          </span>
          {POPULAR_SHORTCUTS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleQuickPick(item.brand, item.model)}
              className="px-3 py-1 rounded-full bg-white hover:bg-emerald-50 border border-slate-200 hover:border-[#00843D] text-[11px] font-bold text-slate-700 hover:text-[#00843D] transition-all whitespace-nowrap shrink-0 shadow-2xs"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN INTERACTIVE STAGE: Visual Selector OR Verified Amaron Result Card */}
      <div ref={resultsRef} className="p-6 md:p-8 flex-1 bg-white">
        <AnimatePresence mode="wait">
          {/* VISUAL BRAND / MODEL PICKER WHEN NO RESULT YET */}
          {!showResults && (
            <motion.div
              key={`picker-${selectedType}-${selectedBrand}-${selectedModel}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {!selectedBrand ? (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm sm:text-base font-black uppercase tracking-wide text-slate-900">
                      Or Tap Your {selectedType} Brand
                    </h4>
                    <span className="text-xs text-slate-500 font-semibold">
                      {availableBrands.length} Brands Available
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                    {availableBrands.map((brand) => (
                      <motion.button
                        key={brand}
                        type="button"
                        whileHover={{ y: -3, scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleBrandChange(brand)}
                        className="py-4 px-3 border border-slate-200 bg-slate-50/70 hover:bg-emerald-50/40 hover:border-[#00843D] hover:shadow-md rounded-2xl text-center font-bold text-xs sm:text-sm text-slate-800 hover:text-[#00843D] transition-colors truncate"
                      >
                        {brand}
                      </motion.button>
                    ))}
                  </div>
                </div>
              ) : !selectedModel ? (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm sm:text-base font-black uppercase tracking-wide text-slate-900">
                      Select {selectedBrand} Model
                    </h4>
                    <button
                      type="button"
                      onClick={() => setSelectedBrand("")}
                      className="text-xs font-bold text-[#00843D] hover:underline"
                    >
                      &larr; Change Brand
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
                    {availableModels.map((model) => (
                      <motion.button
                        key={model}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleModelChange(model)}
                        className="py-3 px-3 border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-[#00843D] hover:shadow-md rounded-xl text-left font-bold text-xs text-slate-800 hover:text-[#00843D] transition-all flex items-center justify-between gap-1 group"
                      >
                        <span className="truncate">{model}</span>
                        <ChevronRight
                          size={14}
                          className="text-slate-300 group-hover:text-[#00843D] shrink-0"
                        />
                      </motion.button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm sm:text-base font-black uppercase tracking-wide text-slate-900">
                      Select {selectedBrand} {selectedModel} Variant
                    </h4>
                    <button
                      type="button"
                      onClick={() => setSelectedModel("")}
                      className="text-xs font-bold text-[#00843D] hover:underline"
                    >
                      &larr; Change Model
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {availableVariants.map((variant) => (
                      <motion.button
                        key={variant}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleVariantChange(variant)}
                        className="p-4 border border-slate-200 bg-slate-50 hover:bg-emerald-50/40 hover:border-[#00843D] hover:shadow-md rounded-2xl text-left transition-all flex items-center justify-between"
                      >
                        <div>
                          <div className="font-bold text-sm text-slate-900">{variant}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            Tap for OEM verified battery match
                          </div>
                        </div>
                        <ArrowRight size={16} className="text-[#00843D]" />
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* VERIFIED AMARON-GRADE MATCH RESULT */}
          {showResults && recommendedProduct && pricing && warrantyInfo && (
            <motion.div
              key={`result-${recommendedProduct.id}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="space-y-6"
            >
              {/* Match Summary Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-emerald-50/70 border border-emerald-200 rounded-2xl px-4 py-3">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                  <BadgeCheck size={20} className="text-[#00843D] shrink-0" />
                  <div>
                    <span className="font-black text-[#00843D] uppercase tracking-wider mr-2">
                      100% OEM Fitment Matched:
                    </span>
                    <span className="font-bold text-slate-900">
                      {selectedBrand} {selectedModel}
                      {selectedVariant ? ` (${selectedVariant})` : ""} • {selectedFuel || "Standard"} • {selectedYear}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleShareMatch}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-[#00843D] bg-white border border-slate-200 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    {copiedLink ? <Check size={13} className="text-[#00843D]" /> : <Share2 size={13} />}
                    {copiedLink ? "Link Copied!" : "Share Match"}
                  </button>
                </div>
              </div>

              {/* AMARON TIER COMPARISON CARDS (When multiple warranty tiers exist: 48M / 18M / 12M) */}
              {warrantyVariants.length > 1 && (
                <div>
                  <div className="text-[11px] font-black uppercase tracking-widest text-slate-500 mb-2.5 flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-[#00843D]" />
                    Compare {warrantyVariants.length} Compatible Warranty Options (Select Your Tier):
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {warrantyVariants.map((tierProd, idx) => {
                      const tierPrice = getProductPricing(tierProd);
                      const tierCopy = getWarrantyBadgeCopy(tierProd.warranty);
                      const isSelected = tierProd.id === recommendedProduct.id;
                      return (
                        <button
                          key={tierProd.id}
                          type="button"
                          onClick={() => setRecommendedProduct(tierProd)}
                          className={clsx(
                            "text-left p-4 rounded-2xl border-2 transition-all relative overflow-hidden",
                            isSelected
                              ? "border-[#00843D] bg-emerald-50/40 shadow-md"
                              : "border-slate-200 bg-white hover:border-emerald-300"
                          )}
                        >
                          {idx === 0 && (
                            <span className="absolute top-0 right-0 bg-amber-400 text-slate-950 text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-bl-lg">
                              Best Value
                            </span>
                          )}
                          <div className="text-[10px] font-black uppercase tracking-widest text-[#00843D]">
                            {tierCopy.tier}
                          </div>
                          <div className="text-base font-heading font-black text-slate-900 mt-0.5">
                            {tierProd.warranty || "Standard"}
                          </div>
                          <div className="text-[11px] text-slate-500 mb-2">{tierCopy.split}</div>
                          <div className="flex items-baseline gap-2">
                            <span className="text-lg font-black text-slate-900">
                              {formatINR(tierPrice.price)}
                            </span>
                            <span className="text-xs text-slate-400 line-through">
                              {formatINR(tierPrice.mrp)}
                            </span>
                            <span className="text-[10px] font-black text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                              {tierPrice.discountPercent}% OFF
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* MAIN SELECTED PRODUCT HERO CARD */}
              <div className="bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 border border-slate-200 rounded-3xl p-6 md:p-8 flex flex-col lg:flex-row gap-8 items-center shadow-lg relative overflow-hidden">
                {/* Product Image */}
                <div className="w-52 h-52 sm:w-60 sm:h-60 bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-center shrink-0 relative shadow-sm">
                  {recommendedProduct.image ? (
                    <div className="w-full h-full relative">
                      <Image
                        src={recommendedProduct.image}
                        alt={recommendedProduct.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <Battery size={72} className="text-slate-400" />
                  )}
                  <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#00843D] text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md whitespace-nowrap">
                    {warrantyInfo.tier}
                  </span>
                </div>

                {/* Details + Pricing + Actions */}
                <div className="flex-1 w-full">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                    <div>
                      <span className="text-[#00843D] font-black text-[11px] tracking-widest uppercase block mb-1">
                        {recommendedProduct.series || "Goodwin Power"} •{" "}
                        {recommendedProduct.technology || "SMF VRLA AGM"}
                      </span>
                      <h4 className="text-2xl sm:text-3xl font-heading font-black text-slate-900">
                        {recommendedProduct.name}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">
                        {matchedFitment?.notes || recommendedProduct.description}
                      </p>
                    </div>

                    {/* Live Price Box */}
                    <div className="bg-white border border-emerald-200 rounded-2xl px-4 py-3 text-left sm:text-right shrink-0 shadow-xs">
                      <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                        Online Direct Price
                      </div>
                      <div className="text-2xl font-black text-slate-900 leading-tight">
                        {formatINR(pricing.price)}
                      </div>
                      <div className="flex items-center sm:justify-end gap-1.5 text-xs">
                        <span className="text-slate-400 line-through">
                          {formatINR(pricing.mrp)}
                        </span>
                        <span className="font-black text-[#00843D]">
                          Save {formatINR(pricing.mrp - pricing.price)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 6-Cell Technical Specification Matrix (Amaron Standard) */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 mb-5">
                    <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                      <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
                        <Zap size={11} className="text-[#00843D]" /> Capacity
                      </span>
                      <strong className="text-slate-900 text-xs sm:text-sm">
                        {recommendedProduct.ah || "N/A"}
                      </strong>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                      <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
                        <Battery size={11} className="text-[#00843D]" /> Voltage
                      </span>
                      <strong className="text-slate-900 text-xs sm:text-sm">
                        {recommendedProduct.voltage || "12V"}
                      </strong>
                    </div>
                    <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                      <span className="text-[10px] text-emerald-700 uppercase font-bold flex items-center gap-1">
                        <ShieldCheck size={11} /> Warranty
                      </span>
                      <strong className="text-[#00843D] text-xs sm:text-sm font-black">
                        {recommendedProduct.warranty || "48 Months"}
                      </strong>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                      <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
                        <Ruler size={11} className="text-slate-500" /> Dimensions
                      </span>
                      <strong className="text-slate-900 text-[11px] sm:text-xs">
                        {recommendedProduct.dimensions || "OEM Std"}
                      </strong>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                      <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
                        <Weight size={11} className="text-slate-500" /> Weight
                      </span>
                      <strong className="text-slate-900 text-xs sm:text-sm">
                        {recommendedProduct.weight || "OEM Std"}
                      </strong>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                      <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
                        <PlugZap size={11} className="text-slate-500" /> Terminal
                      </span>
                      <strong className="text-slate-900 text-[11px] sm:text-xs">
                        {recommendedProduct.terminalLayout || "Right (+)"}
                      </strong>
                    </div>
                  </div>

                  {/* Pincode Serviceability Check (Amaron Standard) */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-3 mb-5 flex flex-col sm:flex-row sm:items-center gap-2.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-700 shrink-0">
                      <MapPin size={15} className="text-[#00843D]" />
                      <span>Check Delivery:</span>
                    </div>
                    <div className="flex flex-1 gap-2">
                      <input
                        type="text"
                        maxLength={6}
                        value={pinInput}
                        onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ""))}
                        placeholder="Enter 6-digit PIN code..."
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:border-[#00843D]"
                      />
                      <button
                        type="button"
                        onClick={() => checkPincode(pinInput)}
                        className="px-4 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider transition-colors"
                      >
                        Check
                      </button>
                    </div>
                    {pincodeStatus?.checked && (
                      <div
                        className={clsx(
                          "text-[11px] font-bold flex items-center gap-1",
                          pincodeStatus.available ? "text-[#00843D]" : "text-red-600"
                        )}
                      >
                        <CheckCircle2 size={13} />
                        <span>
                          {pincodeStatus.available
                            ? `${pincodeStatus.city} • ${pincodeStatus.deliveryTime}`
                            : pincodeStatus.message}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* PRIMARY CONVERSION BUTTONS */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleBuyNow(recommendedProduct)}
                      className="bg-[#00843D] hover:bg-[#006830] text-white px-4 py-3.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-700/20 active:scale-[0.98]"
                    >
                      <Zap size={15} /> Buy Now
                    </button>
                    <button
                      type="button"
                      onClick={() => addToCart(recommendedProduct, 1)}
                      className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md active:scale-[0.98]"
                    >
                      <ShoppingCart size={15} /> Add to Cart
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-emerald-50 hover:bg-emerald-100 text-[#00843D] border border-emerald-200 px-4 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                    >
                      <Phone size={14} /> WhatsApp Dealer
                    </a>
                    <button
                      type="button"
                      onClick={() => setShowCallbackForm((v) => !v)}
                      className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-4 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                    >
                      <PhoneCall size={14} /> Free Callback
                    </button>
                  </div>

                  {/* Secondary Links */}
                  <div className="mt-4 pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-4">
                      <Link
                        href={`/products/${recommendedProduct.slug}`}
                        className="font-bold text-slate-700 hover:text-[#00843D] inline-flex items-center gap-1"
                      >
                        Full Product Details <ChevronRight size={14} />
                      </Link>
                      <a
                        href={`/api/datasheet/${recommendedProduct.slug}?download=true`}
                        download
                        className="font-bold text-slate-700 hover:text-[#00843D] inline-flex items-center gap-1"
                      >
                        <Download size={13} /> OEM Datasheet (PDF)
                      </a>
                    </div>
                    <Link
                      href="/dealers"
                      className="font-bold text-[#00843D] hover:underline inline-flex items-center gap-1"
                    >
                      <MapPin size={13} /> Find Nearest Authorized Dealer
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* UNVERIFIED / ELECTRIC VEHICLE SPECIALIZED FLOW */}
          {showResults && !recommendedProduct && (
            <motion.div
              key="unverified"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto text-center py-4"
            >
              <div className="w-16 h-16 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-center mx-auto mb-4 text-amber-600">
                <Info size={30} />
              </div>
              <h4 className="text-xl sm:text-2xl font-heading font-black text-slate-900 uppercase mb-2">
                {selectedFuel === "Electric"
                  ? "Electric Vehicle (EV) Specialist Fitment Check"
                  : "Custom OEM Fitment Verification"}
              </h4>
              <p className="text-slate-600 text-sm mb-2">
                For{" "}
                <strong>
                  {selectedBrand} {selectedModel}
                  {selectedVariant ? ` (${selectedVariant})` : ""}
                </strong>{" "}
                ({selectedFuel || "Custom"} • {selectedYear}):
              </p>
              <p className="text-slate-500 text-xs leading-relaxed mb-6">
                {selectedFuel === "Electric"
                  ? "Electric scooters use high-voltage lithium traction packs and/or specialized 12V auxiliary batteries. Share your phone number below or WhatsApp our EV fitment engineers for exact tray & connector verification."
                  : "To guarantee 100% exact tray dimensions, cold cranking amps, and terminal polarity, request an instant free callback or message our fitment team on WhatsApp."}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#00843D] hover:bg-[#006830] text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-700/20"
                >
                  <Phone size={15} /> WhatsApp Fitment Engineers
                </a>
                <button
                  type="button"
                  onClick={() => setShowCallbackForm(true)}
                  className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  <PhoneCall size={15} /> Request Free Callback
                </button>
                <Link
                  href="/products"
                  className="bg-white hover:bg-slate-50 text-slate-700 px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all border border-slate-300 flex items-center justify-center"
                >
                  Browse All Batteries
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AMARON-STYLE LEAD CAPTURE / CALLBACK PANEL */}
        <AnimatePresence>
          {showCallbackForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mt-6"
            >
              <div className="bg-slate-50 border border-emerald-200 rounded-2xl p-5 md:p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h5 className="text-sm sm:text-base font-black text-slate-900 uppercase">
                      Request Free Dealer Callback &amp; Best Price Quote
                    </h5>
                    <p className="text-xs text-slate-500">
                      Same-day delivery availability, old battery exchange value, and fitment guidance.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCallbackForm(false)}
                    className="text-slate-400 hover:text-slate-700 p-1"
                  >
                    <X size={18} />
                  </button>
                </div>

                {callbackSuccess ? (
                  <div className="bg-emerald-50 border border-emerald-200 text-[#00843D] p-4 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2">
                    <CheckCircle2 size={18} className="shrink-0" />
                    <span>{callbackSuccess}</span>
                  </div>
                ) : (
                  <form onSubmit={handleCallbackSubmit} className="space-y-3">
                    {callbackError && (
                      <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-xl text-xs font-semibold">
                        {callbackError}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Your Name *"
                        value={callbackForm.name}
                        onChange={(e) =>
                          setCallbackForm((f) => ({ ...f, name: e.target.value }))
                        }
                        className="bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#00843D]"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="10-Digit Mobile *"
                        maxLength={10}
                        value={callbackForm.phone}
                        onChange={(e) =>
                          setCallbackForm((f) => ({
                            ...f,
                            phone: e.target.value.replace(/\D/g, ""),
                          }))
                        }
                        className="bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#00843D]"
                      />
                      <input
                        type="text"
                        placeholder="City (e.g. Delhi, Indore)"
                        value={callbackForm.city}
                        onChange={(e) =>
                          setCallbackForm((f) => ({ ...f, city: e.target.value }))
                        }
                        className="bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#00843D]"
                      />
                      <input
                        type="text"
                        maxLength={6}
                        placeholder="6-Digit Pincode"
                        value={callbackForm.pincode}
                        onChange={(e) =>
                          setCallbackForm((f) => ({
                            ...f,
                            pincode: e.target.value.replace(/\D/g, ""),
                          }))
                        }
                        className="bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#00843D]"
                      />
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={callbackLoading}
                        className="bg-[#00843D] hover:bg-[#006830] disabled:opacity-60 text-white px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-md"
                      >
                        {callbackLoading ? (
                          <>
                            <Loader2 size={14} className="animate-spin" /> Submitting...
                          </>
                        ) : (
                          <>
                            <PhoneCall size={14} /> Confirm Callback Request
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
