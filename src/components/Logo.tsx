export function Logo({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <rect width="34" height="34" rx="10" fill={dark ? "#c3e468" : "#12331f"} />
        {/* a field parcel grid with a sprouting leaf */}
        <path d="M7 24.5 17 20l10 4.5L17 29z" fill={dark ? "#12331f" : "#c3e468"} opacity=".9" />
        <path d="M12 22.3 22 26.8M22 22.3 12 26.8" stroke={dark ? "#c3e468" : "#12331f"} strokeWidth="1.1" opacity=".7" />
        <path d="M17 20V12" stroke={dark ? "#12331f" : "#c3e468"} strokeWidth="2" strokeLinecap="round" />
        <path d="M17 14.5c0-4 2.8-6.5 7-6.5 0 4-2.8 6.5-7 6.5z" fill={dark ? "#12331f" : "#c3e468"} />
        <path d="M17 16.5c0-3-2.2-5-5.5-5 0 3 2.2 5 5.5 5z" fill={dark ? "#12331f" : "#c3e468"} opacity=".75" />
      </svg>
      {!compact && (
        <span className={`font-display text-lg font-semibold tracking-tight ${dark ? "text-cream-50" : "text-forest-900"}`}>
          AgriNexus<span className={dark ? "text-paddy-400" : "text-leaf-600"}> AI</span>
        </span>
      )}
    </span>
  );
}
