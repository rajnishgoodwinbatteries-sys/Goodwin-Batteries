"use client";

import { useState, useRef } from "react";

/**
 * Interactive Hairline-style isometric 12V battery line illustration.
 * Responds smoothly to pointer position with 1px architectural strokes
 * and highlights internal cell plates and terminals on hover.
 */
export default function HairlineBatteryFigure() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [activePart, setActivePart] = useState<string>(
    "12V Automotive Battery — Move cursor to inspect internal architecture"
  );

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1..1
    setTilt({ x: nx * 8, y: ny * 6 });

    if (ny < -0.25 && nx < 0) {
      setActivePart("Negative Terminal (-) — Precision cast lead-antimony post");
    } else if (ny < -0.25 && nx >= 0) {
      setActivePart("Positive Terminal (+) — High-conductivity sealed terminal");
    } else if (ny >= -0.25 && ny <= 0.25) {
      setActivePart("Calcium-Tin Radial Plates — 6-cell 12V energy core");
    } else {
      setActivePart("Reinforced Polypropylene Shell — Vibration & heat protection");
    }
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
    setActivePart("12V Automotive Battery — Move cursor to inspect internal architecture");
  };

  const plateShiftX = tilt.x * 0.45;
  const plateShiftY = tilt.y * 0.45;
  const lidShiftY = Math.min(0, tilt.y * 0.8 - 2);

  return (
    <div className="w-full rounded-2xl bg-[#0B1215] border border-white/10 p-6 sm:p-8 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-4">
        <span>GOODWIN / 12V ARCHITECTURE</span>
        <span className="text-emerald-400">INTERACTIVE BLUEPRINT</span>
      </div>

      <div className="relative w-full aspect-[4/3] flex items-center justify-center">
        <svg
          ref={svgRef}
          viewBox="0 0 420 300"
          className="w-full h-full max-w-[420px] cursor-crosshair"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          role="img"
          aria-label="Interactive isometric 12V Goodwin battery line drawing"
        >
          {/* Subtle architectural baseline grid */}
          <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
            <line x1="40" y1="245" x2="380" y2="245" />
            <line x1="70" y1="265" x2="350" y2="265" />
          </g>

          {/* Outer Battery Case (Isometric Prism) */}
          <g
            transform={`translate(${tilt.x * 0.25}, ${tilt.y * 0.25})`}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Front-left face */}
            <path d="M90 112 L210 164 L210 250 L90 198 Z" />
            {/* Front-right face */}
            <path d="M210 164 L330 112 L330 198 L210 250 Z" />
            {/* Subtle side reinforcement ribs */}
            <line x1="120" y1="138" x2="120" y2="200" stroke="rgba(203,213,225,0.28)" />
            <line x1="150" y1="151" x2="150" y2="213" stroke="rgba(203,213,225,0.28)" />
            <line x1="180" y1="164" x2="180" y2="226" stroke="rgba(203,213,225,0.28)" />
          </g>

          {/* Internal 6-Cell Calcium-Tin Plate Array (responds to cursor) */}
          <g
            transform={`translate(${plateShiftX}, ${plateShiftY})`}
            fill="none"
            stroke="#34D399"
            strokeWidth="1.25"
            strokeLinecap="round"
          >
            {[0, 1, 2, 3, 4].map((i) => {
              const ox = 224 + i * 20;
              const oy = 166 - i * 8.5;
              return (
                <path
                  key={i}
                  d={`M${ox} ${oy} L${ox} ${oy + 64} L${ox + 12} ${oy + 59} L${ox + 12} ${oy - 5} Z`}
                  strokeOpacity={0.45 + i * 0.11}
                />
              );
            })}
          </g>

          {/* Top Lid & Terminals (lifts slightly on upward pointer motion) */}
          <g
            transform={`translate(${tilt.x * 0.35}, ${lidShiftY})`}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Top surface */}
            <path
              d="M90 112 L210 60 L330 112 L210 164 Z"
              fill="#0B1215"
              fillOpacity="0.88"
              stroke="#E2E8F0"
              strokeWidth="1.5"
            />
            {/* Vent cap strip */}
            <path
              d="M150 96 L210 70 L270 96 L210 122 Z"
              stroke="rgba(52,211,153,0.65)"
              strokeWidth="1.1"
            />
            {/* Negative Terminal (-) */}
            <g stroke="#94A3B8" strokeWidth="1.5">
              <ellipse cx="144" cy="108" rx="11" ry="6" />
              <line x1="133" y1="108" x2="133" y2="94" />
              <line x1="155" y1="108" x2="155" y2="94" />
              <ellipse cx="144" cy="94" rx="11" ry="6" fill="#0B1215" />
            </g>
            {/* Positive Terminal (+) highlighted in Goodwin Emerald */}
            <g stroke="#34D399" strokeWidth="1.6">
              <ellipse cx="276" cy="108" rx="11" ry="6" />
              <line x1="265" y1="108" x2="265" y2="94" />
              <line x1="287" y1="108" x2="287" y2="94" />
              <ellipse cx="276" cy="94" rx="11" ry="6" fill="#0B1215" />
            </g>
          </g>
        </svg>
      </div>

      <div className="pt-4 border-t border-white/10 text-xs font-mono text-slate-300 min-h-[20px]">
        {activePart}
      </div>
    </div>
  );
}
