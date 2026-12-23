"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Category } from "@/types";
import { supabase } from "@/lib/supabase";
import {
  B2B_CONTACT_NAME,
  B2B_WHATSAPP_DISPLAY,
  B2BEnquiryType,
  buildB2BWhatsAppUrl,
  buildSubmittedFormWhatsAppUrl,
} from "@/lib/b2b-whatsapp";
import {
  B2BButtonLocation,
  trackB2BFormSubmit,
  trackProductCategoryClick,
  trackWhatsAppClick,
} from "@/lib/b2b-tracking";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Handshake,
  Headphones,
  Layers,
  Loader2,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  Store,
  Truck,
  AlertCircle,
  MessageCircle,
} from "lucide-react";

const PARTNER_TYPES: {
  title: string;
  desc: string;
  cta: string;
  enquiryType: B2BEnquiryType;
  location: B2BButtonLocation;
  icon: typeof Building2;
}[] = [
  {
    title: "Battery Distributors",
    desc: "Explore opportunities to distribute Goodwin Batteries in your region.",
    cta: "Enquire for Distributorship",
    enquiryType: "distributor",
    location: "distributor_section",
    icon: Building2,
  },
  {
    title: "Retail Battery Dealers",
    desc: "Expand your battery product portfolio with Goodwin.",
    cta: "Enquire for Dealership",
    enquiryType: "dealer",
    location: "dealer_section",
    icon: Store,
  },
  {
    title: "Wholesale Traders",
    desc: "Connect with us for bulk purchase enquiries.",
    cta: "Request Wholesale Pricing",
    enquiryType: "wholesaler",
    location: "partner_types_section",
    icon: Package,
  },
  {
    title: "Institutional & Fleet Buyers",
    desc: "Discuss bulk battery procurement requirements.",
    cta: "Discuss Fleet Procurement",
    enquiryType: "institutional",
    location: "partner_types_section",
    icon: Truck,
  },
];

const WHY_PARTNER_BENEFITS = [
  {
    title: "Business Partnership Opportunities",
    desc: "Structured dealership and distribution engagement tailored to local and regional automotive markets.",
    icon: Handshake,
  },
  {
    title: "Multiple Battery Categories",
    desc: "Access automotive, two-wheeler, commercial, agricultural, inverter, VRLA, and EV battery lines under one brand.",
    icon: Layers,
  },
  {
    title: "Bulk Purchase Enquiries",
    desc: "Customized wholesale pricing quotes prepared according to product category, volume, and business requirements.",
    icon: Package,
  },
  {
    title: "Dealer & Distributor Support",
    desc: "Direct business onboarding assistance, product catalogue sharing, and ongoing trade coordination.",
    icon: ShieldCheck,
  },
  {
    title: "Dedicated Business Communication",
    desc: "Speak directly with our B2B business desk on WhatsApp or phone for fast commercial clarity.",
    icon: Headphones,
  },
  {
    title: "Pan-India Supply Enquiries",
    desc: "Open to dealership, distribution, and bulk supply discussions across Indian cities and districts.",
    icon: MapPin,
  },
];

const ONBOARDING_STEPS = [
  {
    step: "STEP 1",
    title: "Submit Your Enquiry",
    desc: "Share your business and location details via WhatsApp or the B2B enquiry form.",
  },
  {
    step: "STEP 2",
    title: "Discuss Requirements",
    desc: "Our team understands your product categories, market type, and quantity requirements.",
  },
  {
    step: "STEP 3",
    title: "Commercial Discussion",
    desc: "Receive relevant product catalogue details, MOQ guidance, and bulk pricing.",
  },
  {
    step: "STEP 4",
    title: "Partnership Onboarding",
    desc: "Complete documentation and finalize dealership or distributorship terms.",
  },
];

const B2B_FAQS = [
  {
    q: "How can I become a Goodwin Batteries dealer?",
    a: "You can connect directly with our business team on WhatsApp (+91 9667724411) or submit the B2B enquiry form on this page with your firm name, city, state, and interested battery categories. Our team will walk you through dealership requirements and onboarding steps.",
  },
  {
    q: "How can I apply for distributorship?",
    a: "Click 'Become a Goodwin Distributor' or select 'Distributor' in the B2B enquiry form. Share your current automotive/battery distribution profile and target region so our commercial team can discuss distributorship eligibility and terms.",
  },
  {
    q: "Do you provide wholesale battery pricing?",
    a: "Yes. Wholesale and bulk pricing is available on request and is shared directly after reviewing your product category mix, business type, and estimated order quantity.",
  },
  {
    q: "What is the minimum order quantity?",
    a: "MOQ varies as per product category and business requirements (retail dealer, wholesaler, institutional buyer, or regional distributor). Connect on WhatsApp to discuss the exact MOQ for your selected categories.",
  },
  {
    q: "Which battery categories are available?",
    a: "Goodwin Batteries offers categories including Automotive, Two-Wheeler, Commercial Heavy Duty, Agricultural & Tractors, Inverter & UPS, VRLA & SMF, E-Rickshaw & EV, and Lithium-Ion—subject to current stock and regional availability.",
  },
  {
    q: "Do you accept bulk purchase enquiries?",
    a: "Yes. We welcome bulk purchase enquiries from wholesale traders, fleet operators, workshops, and institutional buyers.",
  },
  {
    q: "Can I enquire from any Indian state?",
    a: "Yes. Goodwin Batteries welcomes business enquiries from dealers, distributors, and bulk buyers across different Indian states and cities. Regional supply and dispatch logistics are confirmed during commercial discussion.",
  },
  {
    q: "How can I contact the Goodwin Batteries business team?",
    a: "You can message or call Aman Rajarwal directly on WhatsApp at +91 9667724411 for dealer, distributor, and bulk pricing enquiries.",
  },
  {
    q: "How are payment and dispatch terms decided?",
    a: "Payment terms, dispatch timelines, and logistics arrangements depend on order volume, product category, and destination. All commercial terms are discussed and confirmed individually before order confirmation.",
  },
  {
    q: "How can I receive a product catalogue?",
    a: "Click any 'Request Wholesale Pricing' or 'Get Bulk Pricing on WhatsApp' button on this page to request the latest Goodwin Batteries product catalogue directly on WhatsApp.",
  },
];

const BUSINESS_TYPES = [
  "Distributor",
  "Dealer",
  "Wholesaler",
  "Retailer",
  "Workshop",
  "Institutional Buyer",
  "Fleet Operator",
  "Other",
];

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export default function DealerDistributorClient({ categories }: { categories: Category[] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState<string>("");
  const [submittedRef, setSubmittedRef] = useState<string>("");
  const [submittedWhatsAppHref, setSubmittedWhatsAppHref] = useState<string>("");

  const [formData, setFormData] = useState({
    name: "",
    firmName: "",
    mobile: "",
    city: "",
    state: "",
    businessType: "",
    category: "",
    monthlyRequirement: "",
    message: "",
    website: "", // honeypot spam field
  });

  const handleWhatsAppClick = (
    buttonLocation: B2BButtonLocation,
    enquiryType: B2BEnquiryType,
    category?: string
  ) => {
    trackWhatsAppClick({ buttonLocation, enquiryType, category });
  };

  const handleCategoryWhatsAppClick = (categoryName: string) => {
    trackProductCategoryClick(categoryName, "product_section");
    trackWhatsAppClick({
      buttonLocation: "product_section",
      enquiryType: "catalogue",
      category: categoryName,
    });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitStatus("idle");

    // Honeypot bot check
    if (formData.website.trim() !== "") {
      return;
    }

    const cleanMobile = formData.mobile.replace(/\D/g, "");
    if (cleanMobile.length < 10) {
      setSubmitStatus("error");
      setSubmitError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setSubmitting(true);
    try {
      const enquiryId = `GW-B2B-${Date.now().toString().slice(-6)}`;
      const combinedMessage = [
        `Business / Firm Name: ${formData.firmName}`,
        `Business Type: ${formData.businessType}`,
        `Interested Category: ${formData.category}`,
        `Estimated Monthly Requirement: ${formData.monthlyRequirement || "Not specified"}`,
        `Location: ${formData.city}, ${formData.state}`,
        `Additional Message: ${formData.message || "N/A"}`,
      ].join("\n");

      const { error } = await supabase.from("enquiries").insert({
        id: enquiryId,
        name: formData.name.trim(),
        mobile: cleanMobile,
        message: combinedMessage,
        subject: `B2B ${formData.businessType || "Dealer/Distributor"} Enquiry - ${formData.city}, ${formData.state}`,
      });

      const waUrl = buildSubmittedFormWhatsAppUrl({
        ...formData,
        mobile: cleanMobile,
        enquiryId,
      });
      setSubmittedWhatsAppHref(waUrl);

      if (error) {
        console.error("Supabase B2B enquiry insert error:", error);
        setSubmitStatus("error");
        setSubmitError(
          "We could not save your form online right now. Please tap the WhatsApp button below to send your filled enquiry directly to our business desk."
        );
        return;
      }

      trackB2BFormSubmit({
        businessType: formData.businessType,
        category: formData.category,
        state: formData.state,
        city: formData.city,
      });

      setSubmittedRef(enquiryId);
      setSubmitStatus("success");
      setFormData({
        name: "",
        firmName: "",
        mobile: "",
        city: "",
        state: "",
        businessType: "",
        category: "",
        monthlyRequirement: "",
        message: "",
        website: "",
      });
    } catch (err) {
      console.error("Unexpected B2B enquiry error:", err);
      setSubmitStatus("error");
      setSubmitError(
        "Unable to submit the form due to a network issue. You can send your enquiry directly on WhatsApp below."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-white text-slate-900 pb-20 md:pb-0">
      {/* =========================================================
          SECTION 1: HERO BANNER (Deep Navy + Electric Blue + White)
         ========================================================= */}
      <section className="relative bg-obsidian-hero bg-grid-pattern-dark text-white overflow-hidden border-b border-white/10">
        <div className="container relative z-10 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Conversion Column */}
            <div className="lg:col-span-7 flex flex-col items-start">
              {/* Original Goodwin Logo Badge + Eyebrow */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="bg-white px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-sm">
                  <Image
                    src="/assets/logo/Goodwin.png"
                    alt="Goodwin Batteries Official Logo"
                    width={110}
                    height={34}
                    className="object-contain"
                    priority
                  />
                </div>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider">
                  Looking for a Reliable Battery Supply Partner?
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black text-white uppercase tracking-tight leading-[1.06] mb-4">
                BUILD YOUR BATTERY BUSINESS WITH{" "}
                <span className="text-emerald-400">GOODWIN.</span>
              </h1>

              <p className="text-sm sm:text-base font-mono font-semibold text-emerald-200 tracking-wide mb-4">
                Dealer &amp; Distributor Opportunities | Wholesale Battery Supply | Pan-India Business Enquiries
              </p>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mb-7">
                Partner With Goodwin Batteries – Grow Your Battery Business With Competitive Bulk Pricing and Distribution Opportunities. Explore our battery product categories, dealership opportunities and bulk supply solutions. Connect directly with our team for customized wholesale pricing.
              </p>

              {/* 3 Key Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full mb-8">
                {[
                  "Bulk Pricing on Request",
                  "Dealer & Distributor Opportunities",
                  "Pan-India Bulk Supply Enquiries",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl bg-white/[0.06] border border-white/10"
                  >
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                    <span className="text-xs font-semibold text-slate-100 leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto">
                <a
                  href={buildB2BWhatsAppUrl("bulk_pricing")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleWhatsAppClick("hero_section", "bulk_pricing")}
                  className="bg-[#25D366] hover:bg-[#1ebe5d] text-[#052411] px-7 py-4 rounded-xl font-heading font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl shadow-emerald-950/50 transition-all active:scale-[0.98]"
                >
                  <WhatsAppIcon size={19} />
                  <span>GET BULK PRICING ON WHATSAPP</span>
                </a>

                <a
                  href={buildB2BWhatsAppUrl("distributor")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleWhatsAppClick("hero_section", "distributor")}
                  className="bg-emerald-500/15 hover:bg-emerald-500/25 text-white border border-emerald-400/40 px-7 py-4 rounded-xl font-heading font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                >
                  <span>BECOME A GOODWIN DISTRIBUTOR</span>
                  <ArrowRight size={16} />
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Phone size={13} className="text-emerald-400" />
                  B2B Desk ({B2B_CONTACT_NAME}):{" "}
                  <strong className="font-mono text-white">{B2B_WHATSAPP_DISPLAY}</strong>
                </span>
                <a
                  href="#b2b-enquiry-form"
                  className="text-emerald-300 hover:text-white underline underline-offset-4 font-semibold"
                >
                  Or submit the B2B Enquiry Form &darr;
                </a>
              </div>
            </div>

            {/* Right Corporate Product Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.03] border border-white/15 p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center justify-between gap-2 mb-5 pb-4 border-b border-white/10">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
                      GOODWIN BATTERIES • B2B TRADE
                    </div>
                    <div className="text-sm font-heading font-bold text-white">
                      YOUR TRUSTED POWER SOURCE.
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-mono font-bold uppercase">
                    Wholesale Only
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 items-center mb-6">
                  <div className="relative h-44 sm:h-52 rounded-2xl bg-[#121C21] border border-white/10 p-3 flex items-center justify-center">
                    <Image
                      src="/assets/products/goodwin-12vgw-tz5lb.png"
                      alt="Goodwin Two-Wheeler Battery"
                      fill
                      className="object-contain p-3"
                      priority
                    />
                  </div>
                  <div className="relative h-44 sm:h-52 rounded-2xl bg-[#121C21] border border-white/10 p-3 flex items-center justify-center">
                    <Image
                      src="/assets/products/Inverter Batteries.png"
                      alt="Goodwin Inverter Battery"
                      fill
                      className="object-contain p-3"
                      priority
                    />
                  </div>
                </div>

                <div className="rounded-2xl bg-[#121C21] border border-emerald-400/25 p-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                      Wholesale Trade Desk
                    </div>
                    <div className="text-sm font-heading font-bold text-white">
                      Bulk Pricing on Request
                    </div>
                  </div>
                  <a
                    href={buildB2BWhatsAppUrl("catalogue")}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleWhatsAppClick("hero_section", "catalogue")}
                    className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#0B1215] text-xs font-bold shrink-0 transition-colors"
                  >
                    Get Catalogue
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 2: WHO CAN PARTNER WITH GOODWIN?
         ========================================================= */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="container">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00843D] block mb-2">
              B2B Partnership Profiles
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-[#0B1215] uppercase tracking-tight mb-3">
              WHO CAN PARTNER WITH GOODWIN?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We work with automotive trade professionals, distribution networks, and institutional procurement teams looking for dependable battery supply.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PARTNER_TYPES.map((partner) => {
              const Icon = partner.icon;
              return (
                <div
                  key={partner.title}
                  className="bg-white border border-slate-200 hover:border-emerald-500 rounded-2xl p-6 flex flex-col justify-between shadow-xs hover:shadow-lg transition-all"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#0B1215] text-emerald-400 flex items-center justify-center mb-5">
                      <Icon size={22} />
                    </div>
                    <h3 className="text-lg font-heading font-bold text-[#0B1215] mb-2">
                      {partner.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">
                      {partner.desc}
                    </p>
                  </div>

                  <a
                    href={buildB2BWhatsAppUrl(partner.enquiryType, {
                      businessType: partner.title,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleWhatsAppClick(partner.location, partner.enquiryType)}
                    className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-[#00843D] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                  >
                    <WhatsAppIcon size={15} />
                    <span>{partner.cta}</span>
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 3: OUR BATTERY CATEGORIES (NO INDIVIDUAL PRICES!)
         ========================================================= */}
      <section id="b2b-categories" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00843D] block mb-2">
                Verified Product Portfolio
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-black text-[#0B1215] uppercase tracking-tight mb-3">
                OUR BATTERY CATEGORIES
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Get customized wholesale pricing based on product category, quantity and business requirements.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1215] text-white text-xs font-mono font-bold uppercase tracking-wider shrink-0 self-start lg:self-auto">
              <ClipboardList size={15} className="text-emerald-400" />
              <span>BULK PRICING ON REQUEST</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="bg-slate-50 border border-slate-200 hover:border-emerald-500 rounded-2xl overflow-hidden flex flex-col justify-between transition-all hover:shadow-lg group"
              >
                <div>
                  <div className="relative h-44 bg-white border-b border-slate-200 flex items-center justify-center overflow-hidden">
                    <Image
                      src={cat.image || "/assets/logo/Goodwin.png"}
                      alt={`Goodwin ${cat.name} Batteries`}
                      fill
                      className={
                        cat.image?.endsWith(".png")
                          ? "object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                          : "object-cover group-hover:scale-105 transition-transform duration-300"
                      }
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-heading font-bold text-[#0B1215] mb-1.5">
                      {cat.id === "cat-engine-oil" ? cat.name : `${cat.name} Batteries`}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {cat.description}
                    </p>

                    <div className="px-3 py-2 rounded-xl bg-[#0B1215]/5 border border-slate-200 text-center">
                      <span className="text-[11px] font-mono font-black uppercase tracking-wider text-[#0B1215]">
                        BULK PRICING ON REQUEST
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <a
                    href={buildB2BWhatsAppUrl("catalogue", { category: cat.id === "cat-engine-oil" ? cat.name : `${cat.name} Batteries` })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleCategoryWhatsAppClick(cat.id === "cat-engine-oil" ? cat.name : `${cat.name} Batteries`)}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#0B1215] hover:bg-[#00843D] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                  >
                    <WhatsAppIcon size={14} />
                    <span>REQUEST WHOLESALE PRICING</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 4: WHY PARTNER WITH GOODWIN?
         ========================================================= */}
      <section className="py-16 sm:py-20 bg-[#0B1215] text-white border-b border-slate-800">
        <div className="container">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 block mb-2">
              Trade Advantages
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-white uppercase tracking-tight mb-3">
              WHY PARTNER WITH GOODWIN?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Built around straightforward trade communication, multiple automotive and backup battery categories, and long-term business relationships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_PARTNER_BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-emerald-400/40 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-400 flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-white mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{benefit.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 5: HOW TO BECOME A GOODWIN DEALER (4 STEPS)
         ========================================================= */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00843D] block mb-2">
              Simple Onboarding Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-[#0B1215] uppercase tracking-tight mb-3">
              HOW TO BECOME A GOODWIN DEALER
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Four clear steps from initial enquiry to commercial onboarding.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {ONBOARDING_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-lg bg-[#0B1215] text-emerald-400 text-[11px] font-mono font-bold uppercase tracking-widest mb-4">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-heading font-bold text-[#0B1215] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href={buildB2BWhatsAppUrl("dealer")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleWhatsAppClick("dealer_section", "dealer")}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-[#052411] font-heading font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg transition-all"
            >
              <WhatsAppIcon size={18} />
              <span>START YOUR BUSINESS ENQUIRY</span>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 6 & 7: MOQ / BULK ORDERS + PAN-INDIA ENQUIRIES
         ========================================================= */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Section 6: MOQ & Bulk Order Enquiries */}
            <div className="bg-white border border-slate-200 rounded-3xl p-7 sm:p-9 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00843D] block mb-2">
                  Wholesale &amp; Bulk Supply
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-black text-[#0B1215] uppercase tracking-tight mb-4">
                  Bulk Battery Requirements? Let&apos;s Discuss.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                  Whether you are an established distributor, retailer or institutional buyer, connect with our team to discuss minimum order quantity, product availability, pricing and supply requirements.
                </p>

                <div className="space-y-3 mb-7">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                    <Package size={18} className="text-[#00843D] shrink-0 mt-0.5" />
                    <div className="text-sm font-semibold text-[#0B1215]">
                      MOQ: As Per Product Category &amp; Business Requirements.
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                    <ClipboardList size={18} className="text-[#00843D] shrink-0 mt-0.5" />
                    <div className="text-sm font-semibold text-[#0B1215]">
                      Bulk Pricing: Available on Request.
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={buildB2BWhatsAppUrl("moq")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsAppClick("moq_section", "moq")}
                className="w-full py-4 px-6 rounded-xl bg-[#0B1215] hover:bg-[#00843D] text-white font-heading font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 transition-colors"
              >
                <WhatsAppIcon size={18} />
                <span>DISCUSS MOQ ON WHATSAPP</span>
              </a>
            </div>

            {/* Section 7: Pan-India Business Enquiries */}
            <div className="bg-[#0B1215] text-white border border-slate-800 rounded-3xl p-7 sm:p-9 shadow-md flex flex-col justify-between relative overflow-hidden">
              <div
                className="absolute inset-0 pointer-events-none opacity-40"
                style={{
                  background:
                    "radial-gradient(circle at 85% 20%, rgba(0, 168, 79, 0.22), transparent 55%)",
                }}
              />
              <div className="relative z-10">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 block mb-2">
                  Regional Market Enquiries
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-black text-white uppercase tracking-tight mb-4">
                  EXPANDING YOUR BATTERY BUSINESS ACROSS INDIA?
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                  Goodwin Batteries welcomes enquiries from battery distributors, retailers and wholesale buyers across different Indian markets.
                </p>

                {/* Clean India Regional Coverage Visual */}
                <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-5 mb-7">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div className="text-sm font-heading font-bold text-white">
                        North • West • Central • South • East India
                      </div>
                      <div className="text-xs text-slate-400">
                        Share your city, district &amp; state to check dealership &amp; dispatch options.
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] font-mono text-emerald-200">
                    <span className="px-2.5 py-1.5 rounded-lg bg-[#121C21] border border-white/10 text-center">
                      Metro Cities
                    </span>
                    <span className="px-2.5 py-1.5 rounded-lg bg-[#121C21] border border-white/10 text-center">
                      Tier-2 &amp; Tier-3 Hubs
                    </span>
                    <span className="px-2.5 py-1.5 rounded-lg bg-[#121C21] border border-white/10 text-center col-span-2 sm:col-span-1">
                      District Markets
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={buildB2BWhatsAppUrl("location")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsAppClick("pan_india_section", "location")}
                className="relative z-10 w-full py-4 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#0B1215] font-heading font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 transition-colors"
              >
                <WhatsAppIcon size={18} />
                <span>ENQUIRE FOR YOUR LOCATION</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          OPTIONAL B2B ENQUIRY FORM (Wired to Existing Supabase `enquiries`)
         ========================================================= */}
      <section id="b2b-enquiry-form" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="container max-w-4xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00843D] block mb-2">
              Direct Business Enquiry
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-[#0B1215] uppercase tracking-tight mb-3">
              SUBMIT YOUR B2B ENQUIRY
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Prefer sharing your requirements in writing? Fill out the details below and our B2B team will connect with you.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
            {submitStatus === "success" && (
              <div className="mb-8 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={22} className="text-emerald-600 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="font-heading font-bold text-base mb-1">
                      Business Enquiry Submitted ({submittedRef})
                    </h3>
                    <p className="text-sm text-emerald-800 mb-4">
                      Thank you! Your B2B enquiry has been recorded. For faster commercial response, you can also open WhatsApp with your details pre-filled to message {B2B_CONTACT_NAME} directly.
                    </p>
                    {submittedWhatsAppHref && (
                      <a
                        href={submittedWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleWhatsAppClick("enquiry_form", "bulk_pricing")}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-[#052411] font-bold text-xs uppercase tracking-wider transition-colors"
                      >
                        <WhatsAppIcon size={16} />
                        <span>Send Details on WhatsApp Now</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}

            {submitStatus === "error" && (
              <div className="mb-8 p-5 rounded-2xl bg-red-50 border border-red-200 text-red-900">
                <div className="flex items-start gap-3">
                  <AlertCircle size={20} className="text-red-600 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold mb-3">{submitError}</p>
                    {submittedWhatsAppHref && (
                      <a
                        href={submittedWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleWhatsAppClick("enquiry_form", "bulk_pricing")}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366] text-[#052411] font-bold text-xs uppercase tracking-wider"
                      >
                        <WhatsAppIcon size={15} />
                        <span>Continue on WhatsApp</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-5">
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="b2b-website">Website</label>
                <input
                  id="b2b-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="b2b-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="b2b-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div>
                  <label htmlFor="b2b-firm" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Business / Firm Name *
                  </label>
                  <input
                    id="b2b-firm"
                    type="text"
                    required
                    placeholder="Enter your company or shop name"
                    value={formData.firmName}
                    onChange={(e) => setFormData({ ...formData, firmName: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="b2b-mobile" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    id="b2b-mobile"
                    type="tel"
                    required
                    placeholder="10-digit mobile number"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div>
                  <label htmlFor="b2b-city" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    City *
                  </label>
                  <input
                    id="b2b-city"
                    type="text"
                    required
                    placeholder="e.g. Indore, Delhi, Jaipur"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div>
                  <label htmlFor="b2b-state" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    State *
                  </label>
                  <input
                    id="b2b-state"
                    type="text"
                    required
                    placeholder="e.g. Madhya Pradesh"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="b2b-type" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Business Type *
                  </label>
                  <select
                    id="b2b-type"
                    required
                    value={formData.businessType}
                    onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <option value="">Select Business Type</option>
                    {BUSINESS_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="b2b-category" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Interested Battery Category *
                  </label>
                  <select
                    id="b2b-category"
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <option value="">Select Category</option>
                    <option value="Multiple / All Categories">Multiple / All Categories</option>
                    {categories.map((cat) => {
                      const label = cat.id === "cat-engine-oil" ? cat.name : `${cat.name} Batteries`;
                      return (
                        <option key={cat.id} value={label}>
                          {label}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <label htmlFor="b2b-qty" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Estimated Monthly Requirement
                  </label>
                  <input
                    id="b2b-qty"
                    type="text"
                    placeholder="e.g. 50–100 units / To be discussed"
                    value={formData.monthlyRequirement}
                    onChange={(e) => setFormData({ ...formData, monthlyRequirement: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="b2b-message" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Additional Message
                </label>
                <textarea
                  id="b2b-message"
                  rows={3}
                  placeholder="Share any specific model requirements, current brands handled, or questions..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20 resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#0B1215] hover:bg-[#00843D] text-white font-heading font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>SUBMIT BUSINESS ENQUIRY</>
                  )}
                </button>

                <a
                  href={buildB2BWhatsAppUrl("bulk_pricing")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleWhatsAppClick("enquiry_form", "bulk_pricing")}
                  className="w-full sm:w-auto px-6 py-4 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-emerald-950 font-heading font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle size={16} className="text-emerald-700" />
                  <span>Prefer Instant WhatsApp?</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 8: FREQUENTLY ASKED QUESTIONS (10 ACCORDION ITEMS)
         ========================================================= */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="container max-w-4xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00843D] block mb-2">
              B2B Commercial Clarity
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-[#0B1215] uppercase tracking-tight">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <div className="space-y-3">
            {B2B_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-heading font-bold text-[#0B1215]">
                      {idx + 1}. {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-[#00843D] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 9: FINAL CONVERSION BANNER
         ========================================================= */}
      <section className="py-16 sm:py-20 bg-[#0B1215] text-white relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(0, 168, 79, 0.20), transparent 70%)",
          }}
        />
        <div className="container relative z-10 text-center max-w-3xl">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 block mb-3">
            GOODWIN BATTERIES • YOUR TRUSTED POWER SOURCE
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-black uppercase tracking-tight mb-4">
            READY TO PARTNER WITH GOODWIN BATTERIES?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
            Share your business requirements and connect with our team for dealership, distributorship and bulk pricing enquiries.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <a
              href={buildB2BWhatsAppUrl("bulk_pricing")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleWhatsAppClick("footer_cta", "bulk_pricing")}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-[#052411] font-heading font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl transition-all"
            >
              <WhatsAppIcon size={19} />
              <span>GET BULK PRICING ON WHATSAPP</span>
            </a>

            <a
              href="tel:+919667724411"
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-mono font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Phone size={16} className="text-emerald-400" />
              <span>{B2B_CONTACT_NAME}: {B2B_WHATSAPP_DISPLAY}</span>
            </a>
          </div>

          <div className="text-xs text-slate-400">
            Looking for retail batteries instead?{" "}
            <Link href="/products" className="text-emerald-300 hover:text-white underline">
              Visit Retail Catalogue
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          STICKY FLOATING WHATSAPP BUTTON (Desktop + Tablet)
         ========================================================= */}
      <a
        href={buildB2BWhatsAppUrl("bulk_pricing")}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => handleWhatsAppClick("sticky_floating_button", "bulk_pricing")}
        aria-label="Get Bulk Pricing on WhatsApp (+91 9667724411)"
        className="hidden md:flex fixed bottom-6 right-6 z-50 items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-[#052411] font-heading font-black text-sm px-5 py-3.5 rounded-full shadow-2xl shadow-emerald-950/30 hover:scale-105 transition-all"
      >
        <WhatsAppIcon size={22} />
        <span>Get Bulk Pricing</span>
      </a>

      {/* =========================================================
          MOBILE STICKY BOTTOM CTA BAR
         ========================================================= */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#0B1215]/95 backdrop-blur-md border-t border-white/15 px-3.5 py-2.5 shadow-2xl">
        <a
          href={buildB2BWhatsAppUrl("bulk_pricing")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => handleWhatsAppClick("mobile_sticky_cta", "bulk_pricing")}
          aria-label="Get Bulk Pricing on WhatsApp"
          className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] active:bg-[#1ebe5d] text-[#052411] font-heading font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
        >
          <WhatsAppIcon size={18} />
          <span>GET BULK PRICING ON WHATSAPP</span>
        </a>
      </div>
    </div>
  );
}
