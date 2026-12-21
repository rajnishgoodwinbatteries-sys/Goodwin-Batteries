"use client";

import { useState, useMemo } from "react";
import {
  GLOBAL_MANUFACTURERS,
  REGIONS,
  CATEGORY_LEADERS,
  GLOBAL_REFERENCE_DIRECTORIES,
  BENCHMARK_PRIORITIES,
  ManufacturerRegion,
} from "@/data/global-manufacturers";
import {
  Search,
  Globe2,
  Download,
  Filter,
  ExternalLink,
  Award,
  Layers,
  Target,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

const ALL_CATEGORIES = [
  "All",
  "Automotive",
  "Two-Wheeler",
  "Lead-Acid",
  "Inverter",
  "Solar",
  "Industrial",
  "UPS",
  "EV",
  "Lithium-Ion",
  "Energy Storage",
  "Consumer",
];

export default function GlobalDirectoryClient({ mode = "public" }: { mode?: "public" | "admin" }) {
  const [search, setSearch] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<"All" | ManufacturerRegion>("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [onlyPriority, setOnlyPriority] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GLOBAL_MANUFACTURERS.filter((m) => {
      const matchesSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.country.toLowerCase().includes(q) ||
        m.segment.toLowerCase().includes(q) ||
        m.region.toLowerCase().includes(q);
      const matchesRegion = selectedRegion === "All" || m.region === selectedRegion;
      const matchesCategory =
        selectedCategory === "All" || m.categories.includes(selectedCategory);
      const matchesPriority = !onlyPriority || Boolean(m.priority) || Boolean(m.isGoodwin);
      return matchesSearch && matchesRegion && matchesCategory && matchesPriority;
    });
  }, [search, selectedRegion, selectedCategory, onlyPriority]);

  const handleExportCSV = () => {
    const headers = [
      "Company",
      "Country",
      "Region",
      "Major Battery Segment",
      "Categories",
      "Goodwin Benchmark Priority",
      "Benchmark Focus",
    ];
    const rows = filtered.map((m) => [
      m.name,
      m.country,
      m.region,
      m.segment,
      m.categories.join(" | "),
      m.isGoodwin ? "Goodwin (Self)" : m.priority ? `Priority ${m.priority}` : "Standard",
      m.priorityReason || "",
    ]);
    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `goodwin-global-battery-manufacturers-${filtered.length}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const resetAll = () => {
    setSearch("");
    setSelectedRegion("All");
    setSelectedCategory("All");
    setOnlyPriority(false);
  };

  return (
    <div className="space-y-10">
      {/* Priority Benchmarking Matrix (Visible in both Admin & Public) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-[#00843D] mb-1">
              <Target size={13} /> Goodwin Competitive Benchmarking Framework
            </div>
            <h2 className="text-xl font-heading font-black text-slate-900 uppercase tracking-tight">
              6-Tier Global Manufacturer Priorities
            </h2>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setOnlyPriority((v) => !v)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                onlyPriority
                  ? "bg-[#00843D] text-white border-[#00843D]"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#00843D]"
              }`}
            >
              {onlyPriority ? "Showing Priority Benchmarks" : "Filter Priority Tiers Only"}
            </button>
            <button
              type="button"
              onClick={handleExportCSV}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0B1215] hover:bg-[#00843D] text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download size={14} /> Export CSV ({filtered.length})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {BENCHMARK_PRIORITIES.map((p) => (
            <div
              key={p.tier}
              className="p-4 rounded-xl bg-slate-50/80 border border-slate-200 hover:border-[#00843D]/60 transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono font-black uppercase px-2 py-0.5 rounded bg-emerald-100 text-[#00843D]">
                  Priority {p.tier}
                </span>
                <span className="text-[11px] font-medium text-slate-500">{p.focus}</span>
              </div>
              <div className="text-sm font-heading font-bold text-slate-900">{p.companies}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search manufacturer, country, or segment (e.g. Clarios, VRLA, Japan, Inverter)..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-[#00843D]"
            />
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-56">
              <Globe2 size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value as "All" | ManufacturerRegion)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#00843D]"
              >
                <option value="All">All Regions ({GLOBAL_MANUFACTURERS.length})</option>
                {REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r} ({GLOBAL_MANUFACTURERS.filter((m) => m.region === r).length})
                  </option>
                ))}
              </select>
            </div>

            {(search || selectedRegion !== "All" || selectedCategory !== "All" || onlyPriority) && (
              <button
                type="button"
                onClick={resetAll}
                className="px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw size={13} /> Reset
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <Filter size={13} className="text-slate-400 shrink-0" />
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all border cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#00843D] text-white border-[#00843D]"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Directory Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600">
            Showing <strong className="text-slate-900">{filtered.length}</strong> of{" "}
            {GLOBAL_MANUFACTURERS.length} Global Manufacturers
          </div>
          {mode === "admin" && (
            <span className="text-[11px] font-mono text-[#00843D] font-bold">
              Internal Strategy &amp; Sourcing Dataset
            </span>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-mono uppercase tracking-wider text-slate-500 bg-slate-50/50">
                <th className="py-3.5 px-5 font-bold">Company</th>
                <th className="py-3.5 px-4 font-bold">Country / Region</th>
                <th className="py-3.5 px-4 font-bold">Major Battery Segment</th>
                <th className="py-3.5 px-4 font-bold">Classifications</th>
                <th className="py-3.5 px-5 font-bold text-right">Benchmark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.map((m) => (
                <tr
                  key={`${m.name}-${m.country}`}
                  className={
                    m.isGoodwin
                      ? "bg-emerald-50/60 hover:bg-emerald-50 transition-colors"
                      : "hover:bg-slate-50/80 transition-colors"
                  }
                >
                  <td className="py-3.5 px-5 font-heading font-bold text-slate-900 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span>{m.name}</span>
                      {m.isGoodwin && (
                        <span className="text-[9px] font-mono font-black uppercase px-2 py-0.5 rounded-full bg-[#00843D] text-white">
                          GOODWIN OEM
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="text-xs font-bold text-slate-800">{m.country}</div>
                    <div className="text-[11px] text-slate-500">{m.region}</div>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 max-w-xs">{m.segment}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1">
                      {m.categories.slice(0, 4).map((c) => (
                        <span
                          key={c}
                          className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200/80"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3.5 px-5 text-right whitespace-nowrap">
                    {m.isGoodwin ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#00843D]">
                        <CheckCircle2 size={13} /> Flagship Brand
                      </span>
                    ) : m.priority ? (
                      <span
                        className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200"
                        title={m.priorityReason}
                      >
                        <Award size={11} /> Priority {m.priority}
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400">Global Peer</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Category Leaders & Global Industry Associations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
          <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-[#00843D] mb-1">
            <Layers size={13} /> Global Segment Leaders
          </div>
          <h3 className="text-lg font-heading font-black text-slate-900 uppercase mb-4">
            Key Players by Battery Chemistry &amp; Category
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CATEGORY_LEADERS.map((item) => (
              <div
                key={item.category}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-heading font-bold text-slate-900">{item.category}</span>
                  {item.goodwinFocus && (
                    <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-100 text-[#00843D]">
                      Core Focus
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {item.leaders.join(" • ")}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#0B1215] text-white border border-white/10 rounded-2xl p-6 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 mb-1">
              <Globe2 size={13} /> Verified Global Directories
            </div>
            <h3 className="text-lg font-heading font-black uppercase mb-4">
              International Battery Associations
            </h3>
            <div className="space-y-3">
              {GLOBAL_REFERENCE_DIRECTORIES.map((dir) => (
                <a
                  key={dir.name}
                  href={dir.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-emerald-500/40 transition-all group"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {dir.name}
                    </span>
                    <ExternalLink size={12} className="text-slate-400 group-hover:text-emerald-400 shrink-0" />
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{dir.desc}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
