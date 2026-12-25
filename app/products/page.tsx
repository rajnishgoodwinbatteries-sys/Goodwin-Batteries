import { Metadata } from "next";
import { getProducts, getCategories } from "@/lib/data";
import ProductsClient from "@/components/products/ProductsClient";
import { Zap, ShieldCheck, BatteryCharging, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Battery & 4T Engine Oil Catalogue | Two-Wheeler, Car, Inverter & VRLA",
  description:
    "Explore the complete Goodwin Batteries product catalogue — two-wheeler VRLA batteries, automotive batteries, tubular inverter batteries, and BS6 20W-40 4T synthetic motorcycle engine oil.",
  alternates: { canonical: "/products" },
};
import Link from "next/link";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string }>;
}) {
  const resolvedParams = searchParams ? await searchParams : {};
  const products = await getProducts();
  const categories = await getCategories();

  const publishedProducts = products.filter((p) => p.is_published !== false);

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#F6F8F7] text-slate-900">
      {/* Unified Obsidian Catalogue Header */}
      <section className="bg-obsidian-hero bg-grid-pattern-dark text-white py-14 md:py-20 border-b border-white/10 relative overflow-hidden">
        <div className="container relative z-10">
          <p className="text-emerald-400 text-xs font-mono tracking-wide uppercase mb-4">
            Official Catalogue · {publishedProducts.length} Active Models
          </p>

          <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-heading font-semibold text-white mb-4 tracking-tight leading-[1.08]">
            Goodwin <span className="text-emerald-400">battery catalogue</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed mb-8">
            Filter by vehicle application, voltage, price range, and warranty coverage. For wholesale or bulk requirements, visit our B2B Dealer &amp; Distributor desk.
          </p>

          <div className="flex flex-wrap gap-3 text-xs font-mono">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-slate-200">
              <Zap size={14} className="text-[#F5B800]" />
              <span>100% Maintenance-Free VRLA</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-slate-200">
              <ShieldCheck size={14} className="text-emerald-400" />
              <span>Up to 72 Months Warranty</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-slate-200">
              <BatteryCharging size={14} className="text-emerald-400" />
              <span>Factory Direct GST Billing</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 flex-1">
        {/* Next-Gen R&D Banner */}
        <div className="container mb-8">
          <div className="p-5 sm:p-6 rounded-2xl bg-[#0B1215] text-white border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 shadow-md">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
                <Zap size={22} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400">
                    R&amp;D Pipeline
                  </span>
                  <span className="px-2 py-0.5 rounded text-[9px] font-mono font-black uppercase bg-[#F5B800] text-[#0B1215]">
                    Arriving Soon
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-heading font-bold text-white mt-0.5">
                  Explore Upcoming Lines: Heavy E-Rickshaw, Solar Tall Tubular &amp; Smart LFP
                </h3>
              </div>
            </div>
            <Link
              href="/upcoming-products"
              className="bg-[#00843D] hover:bg-[#00A84F] text-white px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider shrink-0 transition-colors flex items-center gap-1.5"
            >
              Preview Pipeline <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="container">
          <ProductsClient
            initialProducts={publishedProducts}
            categories={categories}
            initialCategory={resolvedParams.category}
          />
        </div>
      </section>
    </div>
  );
}
