"use client";

import { useState } from "react";
import { FieldMosaic, NDVI_STOPS } from "@/components/FieldMosaic";
import { Icon } from "@/components/Icon";
import { T } from "@/components/T";

const LAYERS = [
  { id: "true", bn: "প্রকৃত রং", en: "True colour", sub: "True colour" },
  { id: "ndvi", bn: "ফসলের স্বাস্থ্য", en: "Crop health", sub: "NDVI" },
  { id: "flood", bn: "বন্যা", en: "Flood", sub: "Later", disabled: true },
] as const;

/** UI-only layer switch between two pre-rendered illustrations. No imagery is fetched. */
export function SatelliteView() {
  const [mode, setMode] = useState<"ndvi" | "true">("ndvi");
  const grad = NDVI_STOPS.map(([v, c]) => `rgb(${c.join(",")}) ${((v - 0.15) / 0.7) * 100}%`).join(", ");

  return (
    <div className="overflow-hidden rounded-[28px] border border-cream-200 bg-forest-900">
      <div className="flex flex-wrap items-center justify-between gap-3 p-3">
        <div className="flex gap-1 rounded-2xl bg-white/5 p-1">
          {LAYERS.map((l) => {
            const on = mode === l.id;
            const disabled = "disabled" in l && l.disabled;
            return (
              <button
                key={l.id}
                type="button"
                disabled={disabled}
                onClick={() => !disabled && setMode(l.id as "ndvi" | "true")}
                className={`rounded-xl px-3.5 py-1.5 text-left transition-colors ${on ? "bg-paddy-400 text-forest-900" : disabled ? "cursor-not-allowed text-cream-200/35" : "text-cream-200/80 hover:bg-white/5"}`}
              >
                <span className="block font-bn text-sm font-semibold leading-tight"><T bn={l.bn} en={l.en} /></span>
                <span className="block text-[10px] opacity-70">{l.sub}</span>
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-cream-200/70">
          <Icon name="calendar" size={14} /> 28 Nov 2026 · Sentinel-2 L2A
        </div>
      </div>
      <div className="relative">
        <FieldMosaic width={900} height={520} cols={10} rows={7} seed={11} farm={[5, 3]} pixel={10} mode={mode} id={`sat-${mode}`} label={{ bn: "উত্তর মাঠ", en: "North field" }} className="block h-[340px] w-full sm:h-[460px]" />
        {mode === "ndvi" && (
          <div className="absolute right-4 top-4 rounded-xl bg-white px-3 py-1.5 font-bn text-xs font-bold text-clay-600 shadow-lg">⚠ <T bn="চাপের এলাকা · ১২%" en="Stressed area · 12%" /></div>
        )}
        <div className="absolute bottom-3 left-3 rounded-lg bg-black/45 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-white/85">Simulated imagery · 10 m pixels</div>
      </div>
      {mode === "ndvi" && (
        <div className="border-t border-white/10 px-4 py-3">
          <div className="h-2.5 rounded-full" style={{ background: `linear-gradient(90deg, ${grad})` }} />
          <div className="mt-1.5 flex justify-between font-bn text-[11px] text-cream-200/70">
            <span><T bn="দুর্বল / খালি মাটি" en="Weak / bare soil" /></span>
            <span className="font-mono">0.15 · 0.35 · 0.52 · 0.68 · 0.85</span>
            <span><T bn="ঘন ও সুস্থ ফসল" en="Dense, healthy crop" /></span>
          </div>
        </div>
      )}
    </div>
  );
}
