"use client";

import { useEffect } from "react";

/**
 * Re-applies the saved language after React has loaded. The inline script in
 * layout.tsx sets it before first paint, but if React has to re-render the
 * page (e.g. a host injects markup into <head>, causing a hydration mismatch)
 * the <html> attributes are reset — this puts the choice back.
 */
export function LangSync() {
  useEffect(() => {
    try {
      const l = localStorage.getItem("agx-lang");
      if (l === "en" || l === "bn") {
        document.documentElement.dataset.lang = l;
        document.documentElement.lang = l;
      }
    } catch {
      /* storage unavailable — keep the default */
    }
  }, []);
  return null;
}

/** বাংলা / English switch. The choice is kept in this browser only (localStorage). */
export function setLang(lang: "bn" | "en") {
  const el = document.documentElement;
  el.dataset.lang = lang;
  el.lang = lang;
  try {
    localStorage.setItem("agx-lang", lang);
  } catch {
    /* private mode — the switch still works for this page view */
  }
}

export function LangToggle({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  const base = `lang-opt h-8 rounded-lg px-2.5 text-xs font-semibold transition-colors ${dark ? "text-cream-200/75 hover:text-cream-50" : "text-ink-500 hover:text-ink-900"}`;
  return (
    <div
      role="group"
      aria-label="Language / ভাষা"
      className={`inline-flex shrink-0 items-center gap-0.5 rounded-xl p-1 ${dark ? "border border-white/15 bg-white/5" : "border border-cream-300 bg-cream-50"} ${className}`}
    >
      <button type="button" onClick={() => setLang("bn")} className={`${base} lang-opt-bn font-bn text-[13px]`} lang="bn">
        বাংলা
      </button>
      <button type="button" onClick={() => setLang("en")} className={`${base} lang-opt-en`} lang="en">
        English
      </button>
    </div>
  );
}
