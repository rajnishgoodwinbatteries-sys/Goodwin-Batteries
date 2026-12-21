import GlobalDirectoryClient from "@/components/global/GlobalDirectoryClient";
import { Globe2 } from "lucide-react";

export default function AdminCompetitorsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-[#00843D] mb-1">
            <Globe2 size={14} /> Global Market Intelligence
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-black text-foreground tracking-tight">
            Global Battery Manufacturers &amp; Competitors
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Search, filter by region or chemistry, benchmark against Priority 1–6 competitors, and export to Excel/CSV.
          </p>
        </div>
      </div>

      <GlobalDirectoryClient mode="admin" />
    </div>
  );
}
