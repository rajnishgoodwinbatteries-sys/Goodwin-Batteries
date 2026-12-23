"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { getProductPricing, formatINR } from "@/lib/pricing";
import { ArrowRight, ShoppingBag, Zap, ShieldCheck, Truck, Check } from "lucide-react";

export default function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const pricing = getProductPricing(product);
  const isEngineOil = product.category === "cat-engine-oil";

  const displayWarranty =
    product.warranty_options && product.warranty_options.length > 0
      ? product.warranty_options.join(" / ")
      : product.warranty;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    router.push("/checkout");
  };

  return (
    <div className="group bg-white border border-slate-200 hover:border-[#00843D] rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/[0.06] hover:-translate-y-1 flex flex-col justify-between text-slate-900 relative">
      {/* Top Technical Strip */}
      <div className="bg-[#0B1215] px-4 py-2 flex items-center justify-between text-[10px] font-mono">
        <span className="font-bold text-slate-300 tracking-widest uppercase truncate">
          {product.series || "GOODWIN OEM"}
        </span>
        <span className="text-emerald-400 font-bold flex items-center gap-1 shrink-0">
          <Zap size={11} className="text-[#F5B800]" /> {isEngineOil ? "BS6 · 4T Synthetic" : "VRLA / MF"}
        </span>
      </div>

      {/* Product Visual Stage */}
      <div className="relative h-52 bg-[#F6F8F7] p-5 flex items-center justify-center border-b border-slate-100 overflow-hidden">
        {pricing.discountPercent > 0 && (
          <span className="absolute top-3 left-3 z-20 bg-[#00843D] text-white font-mono font-bold text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-md shadow-xs">
            {pricing.discountPercent}% OFF
          </span>
        )}

        <span className="absolute top-3 right-3 z-20 bg-white/95 backdrop-blur-xs text-slate-700 border border-slate-200 font-mono font-bold text-[9px] uppercase px-2 py-0.5 rounded-md flex items-center gap-1 shadow-2xs">
          <Truck size={10} className="text-[#00843D]" /> Doorstep
        </span>

        <Link
          href={`/products/${product.slug}`}
          className="w-full h-full relative z-10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300"
        >
          <Image
            src={product.image || "/assets/logo/Goodwin.png"}
            alt={product.name}
            fill
            className="object-contain"
          />
        </Link>
      </div>

      {/* Details & Pricing */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-heading font-bold text-lg text-slate-900 mb-1 group-hover:text-[#00843D] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <div className="text-xs text-slate-500 mb-3.5 line-clamp-1">
            {product.category || "Automotive & Commercial Starter Battery"}
          </div>

          {/* Mono Spec Matrix */}
          <div className="grid grid-cols-2 gap-2 mb-3.5">
            <div className="bg-[#F6F8F7] border border-slate-200/80 px-2.5 py-2 rounded-xl text-center">
              <span className="block text-[9px] font-mono uppercase font-bold text-slate-400">
                {isEngineOil ? "Pack Size" : "Capacity"}
              </span>
              <strong className="font-mono text-slate-900 text-xs sm:text-sm">
                {product.ah || "Standard AH"}
              </strong>
            </div>
            <div className="bg-[#F6F8F7] border border-slate-200/80 px-2.5 py-2 rounded-xl text-center">
              <span className="block text-[9px] font-mono uppercase font-bold text-slate-400">
                {isEngineOil ? "Standard" : "Warranty"}
              </span>
              <strong className="font-mono text-[#00843D] text-xs sm:text-sm flex items-center justify-center gap-1">
                <ShieldCheck size={12} /> {displayWarranty || "36M"}
              </strong>
            </div>
          </div>

          {/* Pricing Card */}
          <div className="bg-[#F6F8F7] border border-slate-200/90 rounded-xl p-3 mb-3.5">
            <span className="text-[9px] font-mono uppercase font-bold text-slate-500 block">
              Factory-Direct Online Price
            </span>
            <div className="flex flex-wrap items-baseline justify-between gap-1 mt-0.5">
              <div className="flex items-baseline gap-2 shrink-0">
                <span className="font-mono font-black text-xl text-slate-900">
                  {formatINR(pricing.price)}
                </span>
                <span className="text-xs font-mono text-slate-400 line-through">
                  {formatINR(pricing.mrp)}
                </span>
              </div>

              {pricing.mrp > pricing.price && (
                <span className="text-[10px] font-mono font-bold text-[#00843D] bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md shrink-0">
                  Save {formatINR(pricing.mrp - pricing.price)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleAddToCart}
              className={`py-2.5 px-3 rounded-xl font-bold text-[11px] uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                justAdded
                  ? "bg-emerald-700 text-white"
                  : "bg-[#0B1215] hover:bg-slate-800 text-white"
              }`}
            >
              {justAdded ? (
                <>
                  <Check size={13} /> Added
                </>
              ) : (
                <>
                  <ShoppingBag size={13} /> Add to Cart
                </>
              )}
            </button>

            <button
              onClick={handleBuyNow}
              className="py-2.5 px-3 bg-[#00843D] hover:bg-[#00662F] text-white rounded-xl font-bold text-[11px] uppercase tracking-wider text-center flex items-center justify-center gap-1 transition-all shadow-sm cursor-pointer"
            >
              Buy Now &rarr;
            </button>
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="w-full py-1.5 text-center text-[11px] font-bold text-slate-500 hover:text-[#00843D] flex items-center justify-center gap-1 transition-colors"
          >
            <span>Full Specifications &amp; Fitment</span>
            <ArrowRight size={11} />
          </Link>
        </div>
      </div>
    </div>
  );
}
