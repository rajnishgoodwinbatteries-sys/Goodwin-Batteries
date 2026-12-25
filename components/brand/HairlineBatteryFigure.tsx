"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Zap, Shield, Cpu, Maximize2, Minimize2 } from "lucide-react";

type LayerId = "all" | "plates" | "agm" | "terminals" | "shell";

interface LayerSpec {
  id: LayerId;
  label: string;
  title: string;
  desc: string;
  metric: string;
}

const LAYERS: LayerSpec[] = [
  {
    id: "all",
    label: "Full Cutaway",
    title: "12V Sealed VRLA / AGM Architecture",
    desc: "6 series-connected 2.1V cells engineered with Calcium-Tin grids, fiberglass AGM separators, and vibration-armored polypropylene casing.",
    metric: "12.6V Nominal · 6 Cells",
  },
  {
    id: "plates",
    label: "Ca-Tin Plates",
    title: "Calcium-Tin Radial Grid Plates",
    desc: "High-density stamped positive & negative grids maximize active material contact for instant cold-cranking power and low self-discharge.",
    metric: "High CCA · Low Self-Discharge",
  },
  {
    id: "agm",
    label: "AGM Separators",
    title: "Absorbed Glass Mat (AGM) Separators",
    desc: "Micro-porous fiberglass mats hold electrolyte in suspension for zero-spill operation, fast recharge acceptance, and vibration resistance.",
    metric: "100% Maintenance-Free",
  },
  {
    id: "terminals",
    label: "Terminals & Vents",
    title: "Cast Terminals & Flame-Arrestor Vents",
    desc: "Precision-cast lead-antimony terminals with heavy inter-cell busbars and sealed pressure-relief valves prevent acid mist and corrosion.",
    metric: "Series Busbar · Sealed Vent",
  },
  {
    id: "shell",
    label: "Shock Shell",
    title: "Heat-Sealed Polypropylene Armor",
    desc: "Impact-resistant ribbed housing with internal mud-rest chambers protects plates against Indian road shock and under-hood heat.",
    metric: "Impact & Heat Shielded",
  },
];

export default function HairlineBatteryFigure() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [activeLayer, setActiveLayer] = useState<LayerId>("all");
  const [exploded, setExploded] = useState(false);

  const currentSpec = LAYERS.find((l) => l.id === activeLayer) || LAYERS[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx * 10, y: ny * 7 });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const isHighlighted = (layer: LayerId) => activeLayer === "all" || activeLayer === layer;

  const lidOffsetY = exploded ? -38 : Math.min(0, tilt.y * 0.5 - 2);
  const busbarOffsetY = exploded ? -18 : tilt.y * 0.25;
  const platesOffsetY = exploded ? 4 : tilt.y * 0.35;
  const shellOffsetY = exploded ? 24 : tilt.y * 0.2;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full rounded-2xl bg-[#070D10] border border-emerald-500/20 overflow-hidden shadow-2xl select-none flex flex-col"
    >
      {/* Subtle CAD Blueprint Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(52,211,153,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(52,211,153,0.16) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(0,168,79,0.16) 0%, rgba(7,13,16,0.92) 72%)",
        }}
      />

      {/* Top Engineering HUD Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-5 pt-5 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-mono tracking-wider text-slate-300 uppercase">
            GOODWIN / 12V CUTAWAY SCHEMATIC
          </span>
        </div>

        <button
          type="button"
          onClick={() => setExploded((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono font-medium transition-all cursor-pointer border ${
            exploded
              ? "bg-emerald-500 text-slate-950 border-emerald-400"
              : "bg-white/5 hover:bg-white/10 text-emerald-300 border-emerald-500/30"
          }`}
        >
          {exploded ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
          <span>{exploded ? "Assemble View" : "Explode Layers"}</span>
        </button>
      </div>

      {/* Interactive Layer Filter Tabs */}
      <div className="relative z-10 flex items-center gap-1.5 overflow-x-auto no-scrollbar px-5 pt-3">
        {LAYERS.map((layer) => {
          const active = activeLayer === layer.id;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => setActiveLayer(layer.id)}
              className={`px-2.5 py-1.5 rounded-md text-[11px] font-mono transition-all whitespace-nowrap shrink-0 cursor-pointer border ${
                active
                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/60"
                  : "bg-white/[0.03] text-slate-400 border-white/10 hover:text-white hover:border-white/25"
              }`}
            >
              {layer.label}
            </button>
          );
        })}
      </div>

      {/* Main Isometric Cutaway Canvas */}
      <div className="relative z-10 w-full aspect-[4/3] sm:aspect-[16/11] flex items-center justify-center px-3 py-2">
        <svg
          viewBox="0 0 560 400"
          className="w-full h-full max-w-[540px] cursor-crosshair overflow-visible"
          role="img"
          aria-label="Interactive 12V Goodwin battery internal engineering cutaway blueprint"
        >
          <defs>
            <linearGradient id="gwShellFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#132229" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#081014" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="gwPlatePos" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34D399" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="gwPlateNeg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#334155" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="gwGoldBus" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F5B800" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
            <filter id="gwGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Isometric Floor Platform & Measurement Guides */}
          <g stroke="rgba(52,211,153,0.16)" strokeWidth="1" fill="none">
            <path d="M68 292 L280 378 L492 292 L280 206 Z" strokeDasharray="4 4" />
            <path d="M98 292 L280 364 L462 292" strokeOpacity="0.5" />
            {/* Dimension arrows */}
            <line x1="92" y1="312" x2="262" y2="380" stroke="rgba(148,163,184,0.35)" />
            <line x1="298" y1="380" x2="468" y2="312" stroke="rgba(148,163,184,0.35)" />
          </g>
          <text x="135" y="362" fill="#64748B" fontSize="10" fontFamily="monospace">
            VIBRATION BASE · 30G
          </text>
          <text x="345" y="362" fill="#64748B" fontSize="10" fontFamily="monospace">
            6 × 2.1V CELLS = 12.6V
          </text>

          {/* LAYER 1: OUTER POLYPROPYLENE ARMOR SHELL */}
          <motion.g
            animate={{
              x: tilt.x * 0.25,
              y: shellOffsetY,
              opacity: isHighlighted("shell") ? 1 : 0.22,
            }}
            transition={{ type: "spring", stiffness: 160, damping: 20 }}
          >
            {/* Back inner walls */}
            <path
              d="M118 164 L280 96 L442 164 L442 284 L280 352 L118 284 Z"
              fill="url(#gwShellFill)"
              stroke="#475569"
              strokeWidth="1.2"
            />
            {/* Front-left reinforced structural face */}
            <path
              d="M118 164 L280 232 L280 352 L118 284 Z"
              fill="#0D181E"
              fillOpacity="0.88"
              stroke={activeLayer === "shell" ? "#34D399" : "#CBD5E1"}
              strokeWidth={activeLayer === "shell" ? "2" : "1.5"}
            />
            {/* Structural vertical shock ribs on left face */}
            {[0, 1, 2, 3, 4].map((r) => {
              const rx = 144 + r * 28;
              const ryTop = 178 + r * 11.7;
              return (
                <g key={r} stroke="rgba(203,213,225,0.28)" strokeWidth="1.2">
                  <line x1={rx} y1={ryTop} x2={rx} y2={ryTop + 104} />
                  <line x1={rx + 5} y1={ryTop + 2} x2={rx + 5} y2={ryTop + 106} strokeOpacity="0.45" />
                </g>
              );
            })}
            {/* Goodwin Side Badge Etching */}
            <g transform="translate(148, 224) skewY(22.5)">
              <rect
                x="0"
                y="0"
                width="96"
                height="32"
                rx="4"
                fill="rgba(0,132,61,0.18)"
                stroke="rgba(52,211,153,0.55)"
                strokeWidth="1"
              />
              <text x="10" y="14" fill="#34D399" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
                GOODWIN 12V
              </text>
              <text x="10" y="25" fill="#CBD5E1" fontSize="7.5" fontFamily="monospace">
                CALCIUM-TIN VRLA
              </text>
            </g>

            {/* Cutaway Window Frame on Front-Right Face */}
            <path
              d="M280 232 L442 164 L442 284 L280 352 Z"
              fill="rgba(7,13,16,0.35)"
              stroke={activeLayer === "shell" ? "#34D399" : "#94A3B8"}
              strokeWidth={activeLayer === "shell" ? "2" : "1.4"}
            />
            {/* Cutaway bezel highlight */}
            <path
              d="M292 238 L430 180 L430 276 L292 334 Z"
              fill="rgba(5,15,20,0.65)"
              stroke="rgba(52,211,153,0.45)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          </motion.g>

          {/* LAYER 2: 6-CELL CALCIUM-TIN RADIAL PLATES + AGM GLASS-MAT SEPARATORS */}
          <motion.g
            animate={{
              x: tilt.x * 0.5,
              y: platesOffsetY,
              opacity: isHighlighted("plates") || isHighlighted("agm") ? 1 : 0.25,
            }}
            transition={{ type: "spring", stiffness: 150, damping: 18 }}
          >
            {[0, 1, 2, 3, 4, 5].map((cell) => {
              const bx = 298 + cell * 21.5;
              const by = 236 - cell * 9.1;
              const plateHighlighted = isHighlighted("plates");
              const agmHighlighted = isHighlighted("agm");
              return (
                <g key={cell}>
                  {/* AGM Fiberglass Separator Sheet (glows cyan/white when AGM active) */}
                  <path
                    d={`M${bx - 3} ${by + 2} L${bx - 3} ${by + 88} L${bx + 12} ${by + 82} L${bx + 12} ${by - 4} Z`}
                    fill={activeLayer === "agm" ? "rgba(56,189,248,0.28)" : "rgba(226,232,240,0.08)"}
                    stroke={activeLayer === "agm" ? "#38BDF8" : "rgba(226,232,240,0.28)"}
                    strokeWidth={activeLayer === "agm" ? "1.5" : "0.9"}
                    opacity={agmHighlighted ? 1 : 0.25}
                  />
                  {/* Positive Calcium-Tin Radial Plate */}
                  <path
                    d={`M${bx} ${by} L${bx} ${by + 86} L${bx + 14} ${by + 80} L${bx + 14} ${by - 6} Z`}
                    fill={cell % 2 === 0 ? "url(#gwPlatePos)" : "url(#gwPlateNeg)"}
                    stroke={cell % 2 === 0 ? "#34D399" : "#94A3B8"}
                    strokeWidth={activeLayer === "plates" ? "1.6" : "1.1"}
                    opacity={plateHighlighted ? 0.95 : 0.25}
                  />
                  {/* Internal micro-grid mesh lines inside each plate */}
                  <line
                    x1={bx + 7}
                    y1={by - 3}
                    x2={bx + 7}
                    y2={by + 83}
                    stroke={cell % 2 === 0 ? "#A7F3D0" : "#CBD5E1"}
                    strokeWidth="0.6"
                    strokeOpacity="0.55"
                  />
                  <line
                    x1={bx}
                    y1={by + 28}
                    x2={bx + 14}
                    y2={by + 22}
                    stroke={cell % 2 === 0 ? "#A7F3D0" : "#CBD5E1"}
                    strokeWidth="0.6"
                    strokeOpacity="0.55"
                  />
                  <line
                    x1={bx}
                    y1={by + 56}
                    x2={bx + 14}
                    y2={by + 50}
                    stroke={cell % 2 === 0 ? "#A7F3D0" : "#CBD5E1"}
                    strokeWidth="0.6"
                    strokeOpacity="0.55"
                  />
                  {/* Cell index label */}
                  <text
                    x={bx + 3}
                    y={by + 98}
                    fill={cell % 2 === 0 ? "#34D399" : "#94A3B8"}
                    fontSize="8"
                    fontFamily="monospace"
                  >
                    C{cell + 1}
                  </text>
                </g>
              );
            })}
          </motion.g>

          {/* LAYER 3: INTER-CELL SERIES BUSBARS & ANIMATED ENERGY FLOW */}
          <motion.g
            animate={{
              x: tilt.x * 0.6,
              y: busbarOffsetY,
              opacity: isHighlighted("terminals") ? 1 : 0.2,
            }}
            transition={{ type: "spring", stiffness: 150, damping: 18 }}
          >
            {/* Copper/Gold Series Busbar linking all 6 cells */}
            <path
              d="M196 154 L280 188 L412 132"
              fill="none"
              stroke="url(#gwGoldBus)"
              strokeWidth="3"
              strokeLinecap="round"
              filter="url(#gwGlow)"
            />
            {/* Animated Current Flow Pulse */}
            <motion.path
              d="M196 154 L280 188 L412 132"
              fill="none"
              stroke="#FEF08A"
              strokeWidth="2"
              strokeDasharray="10 24"
              animate={{ strokeDashoffset: [0, -68] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
            />
          </motion.g>

          {/* LAYER 4: HEAT-SEALED TOP LID, FLAME-ARRESTOR VENTS & CAST TERMINALS */}
          <motion.g
            animate={{
              x: tilt.x * 0.45,
              y: lidOffsetY,
              opacity: isHighlighted("terminals") || isHighlighted("shell") ? 1 : 0.35,
            }}
            transition={{ type: "spring", stiffness: 145, damping: 18 }}
          >
            {/* Top Isometric Cover */}
            <path
              d="M118 164 L280 96 L442 164 L280 232 Z"
              fill="#0B1419"
              fillOpacity={exploded ? 0.92 : 0.82}
              stroke="#E2E8F0"
              strokeWidth="1.6"
            />
            {/* Inner recessed manifold */}
            <path
              d="M186 156 L280 117 L374 156 L280 195 Z"
              fill="rgba(0,132,61,0.12)"
              stroke="#34D399"
              strokeWidth="1.15"
            />
            {/* 6 Micro Flame-Arrestor Vent Caps */}
            {[0, 1, 2, 3, 4, 5].map((v) => {
              const vx = 216 + v * 22;
              const vy = 160 - v * 4.5 + (v > 2 ? 12 : 0);
              return (
                <ellipse
                  key={v}
                  cx={vx}
                  cy={vy}
                  rx="6.5"
                  ry="3.5"
                  fill="#0B1215"
                  stroke="#34D399"
                  strokeWidth="1"
                />
              );
            })}

            {/* NEGATIVE TERMINAL (-) */}
            <g
              onClick={() => setActiveLayer("terminals")}
              className="cursor-pointer"
            >
              <ellipse cx="188" cy="158" rx="16" ry="8.5" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.6" />
              <path d="M172 158 L172 138 A16 8.5 0 0 0 204 138 L204 158" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.6" />
              <ellipse cx="188" cy="138" rx="16" ry="8.5" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.6" />
              <text x="184" y="142" fill="#E2E8F0" fontSize="13" fontWeight="bold" fontFamily="monospace">
                −
              </text>
            </g>

            {/* POSITIVE TERMINAL (+) */}
            <g
              onClick={() => setActiveLayer("terminals")}
              className="cursor-pointer"
              filter="url(#gwGlow)"
            >
              <ellipse cx="372" cy="158" rx="16" ry="8.5" fill="#064E3B" stroke="#34D399" strokeWidth="1.8" />
              <path d="M356 158 L356 138 A16 8.5 0 0 0 388 138 L388 158" fill="#065F46" stroke="#34D399" strokeWidth="1.8" />
              <ellipse cx="372" cy="138" rx="16" ry="8.5" fill="#047857" stroke="#A7F3D0" strokeWidth="1.8" />
              <text x="367.5" y="142" fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="monospace">
                +
              </text>
            </g>
          </motion.g>

          {/* INTERACTIVE CALLOUT ANNOTATIONS */}
          <g className="text-[10px] font-mono">
            {/* Callout 1: Terminals */}
            <g
              onClick={() => setActiveLayer("terminals")}
              className="cursor-pointer"
              opacity={activeLayer === "all" || activeLayer === "terminals" ? 1 : 0.45}
            >
              <polyline points="388,136 436,92 536,92" fill="none" stroke="#34D399" strokeWidth="1" />
              <circle cx="388" cy="136" r="3.5" fill="#34D399" />
              <text x="440" y="86" fill="#34D399" fontSize="9.5" fontWeight="bold">
                + TERMINAL &amp; BUSBAR
              </text>
              <text x="440" y="104" fill="#94A3B8" fontSize="8.5">
                Low-resistance cast post
              </text>
            </g>

            {/* Callout 2: Calcium-Tin Plates */}
            <g
              onClick={() => setActiveLayer("plates")}
              className="cursor-pointer"
              opacity={activeLayer === "all" || activeLayer === "plates" ? 1 : 0.45}
            >
              <polyline points="424,224 456,248 544,248" fill="none" stroke="#F5B800" strokeWidth="1" />
              <circle cx="424" cy="224" r="3.5" fill="#F5B800" />
              <text x="458" y="242" fill="#F5B800" fontSize="9.5" fontWeight="bold">
                CA-TIN PLATES
              </text>
              <text x="458" y="260" fill="#94A3B8" fontSize="8.5">
                6-cell radial grid core
              </text>
            </g>

            {/* Callout 3: AGM Separators */}
            <g
              onClick={() => setActiveLayer("agm")}
              className="cursor-pointer"
              opacity={activeLayer === "all" || activeLayer === "agm" ? 1 : 0.45}
            >
              <polyline points="172,138 124,92 22,92" fill="none" stroke="#38BDF8" strokeWidth="1" />
              <circle cx="172" cy="138" r="3.5" fill="#38BDF8" />
              <text x="22" y="86" fill="#38BDF8" fontSize="9.5" fontWeight="bold">
                SEALED VRLA / AGM
              </text>
              <text x="22" y="104" fill="#94A3B8" fontSize="8.5">
                Zero-spill glass mat
              </text>
            </g>

            {/* Callout 4: Shock Shell */}
            <g
              onClick={() => setActiveLayer("shell")}
              className="cursor-pointer"
              opacity={activeLayer === "all" || activeLayer === "shell" ? 1 : 0.45}
            >
              <polyline points="124,254 88,274 22,274" fill="none" stroke="#CBD5E1" strokeWidth="1" />
              <circle cx="124" cy="254" r="3.5" fill="#CBD5E1" />
              <text x="22" y="268" fill="#E2E8F0" fontSize="9.5" fontWeight="bold">
                RIBBED ARMOR
              </text>
              <text x="22" y="286" fill="#94A3B8" fontSize="8.5">
                Heat &amp; shock casing
              </text>
            </g>
          </g>
        </svg>
      </div>

      {/* Bottom Live Spec Readout Panel */}
      <div className="relative z-10 px-5 py-4 bg-white/[0.03] border-t border-white/10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSpec.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                {activeLayer === "plates" ? (
                  <Cpu size={14} className="text-amber-400" />
                ) : activeLayer === "terminals" ? (
                  <Zap size={14} className="text-emerald-400" />
                ) : activeLayer === "shell" ? (
                  <Shield size={14} className="text-slate-300" />
                ) : (
                  <Layers size={14} className="text-emerald-400" />
                )}
                <span className="text-sm font-heading font-semibold text-white">
                  {currentSpec.title}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-md">
                {currentSpec.desc}
              </p>
            </div>
            <div className="shrink-0 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-mono text-emerald-300 self-start sm:self-center">
              {currentSpec.metric}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
