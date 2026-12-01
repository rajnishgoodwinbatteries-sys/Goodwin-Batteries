import VehicleFinder from "@/components/vehicle-finder/VehicleFinder";
import { Metadata } from "next";
import { ShieldCheck, Zap, CheckCircle2, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "Find the Right Battery for Your Vehicle | Goodwin Batteries",
  description:
    "Amaron-grade OEM Battery Finder by Goodwin Batteries. Match your Motorcycle, Scooter, Inverter, UPS, or Agro Sprayer in seconds with live INR pricing, warranty comparison, and instant buy.",
};

export default async function FindYourBatteryPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; q?: string; brand?: string; model?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="flex flex-col w-full min-h-screen pt-20 bg-white">
      <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 py-14 md:py-16 border-b border-slate-200 relative overflow-hidden bg-grid-pattern">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[110px] pointer-events-none" />
        <div className="container relative z-10 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 text-[#00843D] text-xs font-black tracking-widest uppercase mb-4">
            <Zap size={14} className="text-amber-500" /> Instant Match Engine • 575+ OEM Fitments
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-slate-900 mb-4 uppercase tracking-tight">
            GOODWIN <span className="text-[#00843D]">BATTERY FINDER</span>
          </h1>
          <p className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto mb-8">
            Select your vehicle make &amp; model—or search instantly—to get OEM-verified Goodwin battery matches with warranty tiers, live pricing, and doorstep delivery.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {[
              { icon: CheckCircle2, label: "100% OEM Fitment" },
              { icon: ShieldCheck, label: "Up to 72M Warranty" },
              { icon: Truck, label: "Free Pan-India Delivery" },
              { icon: Zap, label: "Zero-Wait Instant Match" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-center gap-2 bg-white/90 border border-slate-200 rounded-xl py-2.5 px-3 text-xs font-bold text-slate-700 shadow-xs"
              >
                <item.icon size={15} className="text-[#00843D] shrink-0" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-slate-50/70 flex-1">
        <div className="container max-w-6xl">
          <VehicleFinder
            initialType={params.type}
            initialQuery={params.q}
            initialBrand={params.brand}
            initialModel={params.model}
          />
        </div>
      </section>
    </div>
  );
}
