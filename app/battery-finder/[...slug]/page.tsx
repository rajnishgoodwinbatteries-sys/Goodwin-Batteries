import VehicleFinder from "@/components/vehicle-finder/VehicleFinder";
import { Metadata } from "next";
import { Zap } from "lucide-react";

function formatSlugLabel(slug?: string) {
  if (!slug) return "";
  return decodeURIComponent(slug)
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const resolved = await params;
  const segments = resolved.slug || [];
  const brand = formatSlugLabel(segments[0]);
  const model = formatSlugLabel(segments[1]);
  const variant = formatSlugLabel(segments[2]);

  const vehicleString = [brand, model, variant].filter(Boolean).join(" ");

  return {
    title: `Goodwin Battery for ${vehicleString} | Goodwin Batteries`,
    description: `Find the OEM-verified compatible Goodwin battery for your ${vehicleString}. Compare 12M, 18M & 48M warranty tiers, check live INR price, and order online or via WhatsApp.`,
  };
}

export default async function FindYourBatteryDynamicPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const resolved = await params;
  const segments = resolved.slug || [];
  const brandLabel = formatSlugLabel(segments[0]);
  const modelLabel = formatSlugLabel(segments[1]);
  const variantLabel = formatSlugLabel(segments[2]);
  const vehicleTitle = [brandLabel, modelLabel].filter(Boolean).join(" ");

  return (
    <div className="flex flex-col w-full min-h-screen pt-20 bg-white">
      <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 py-14 border-b border-slate-200 relative overflow-hidden bg-grid-pattern">
        <div className="absolute right-1/4 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[110px] pointer-events-none" />
        <div className="container relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 text-[#00843D] text-xs font-black tracking-widest uppercase mb-4">
            <Zap size={14} className="text-amber-500" /> Direct Vehicle Match
          </div>
          <h1 className="text-3xl md:text-5xl font-heading font-black text-slate-900 mb-4 uppercase tracking-tight">
            GOODWIN BATTERY FOR{" "}
            <span className="text-[#00843D]">{vehicleTitle || "YOUR VEHICLE"}</span>
          </h1>
          <p className="text-slate-600 text-base md:text-lg">
            OEM-verified fitment, dimensions, warranty options, and live pricing matched automatically for your vehicle.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-slate-50/70 flex-1">
        <div className="container max-w-6xl">
          <VehicleFinder
            initialBrand={brandLabel || undefined}
            initialModel={modelLabel || undefined}
            initialVariant={variantLabel || undefined}
          />
        </div>
      </section>
    </div>
  );
}
