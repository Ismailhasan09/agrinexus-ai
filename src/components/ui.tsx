import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { T } from "./T";

export type Tone = "leaf" | "sun" | "clay" | "river" | "plum" | "ink" | "paddy";

const TAG: Record<Tone, string> = {
  leaf: "bg-leaf-100 text-leaf-700",
  sun: "bg-sun-100 text-sun-600",
  clay: "bg-clay-100 text-clay-600",
  river: "bg-river-100 text-river-600",
  plum: "bg-plum-100 text-plum-500",
  ink: "bg-cream-200 text-ink-700",
  paddy: "bg-paddy-200 text-forest-800",
};

const ICO: Record<Tone, string> = {
  leaf: "bg-leaf-100 text-leaf-700",
  sun: "bg-sun-100 text-sun-600",
  clay: "bg-clay-100 text-clay-500",
  river: "bg-river-100 text-river-600",
  plum: "bg-plum-100 text-plum-500",
  ink: "bg-cream-200 text-ink-700",
  paddy: "bg-paddy-300 text-forest-900",
};

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-3xl border border-cream-200 bg-cream-50 p-5 shadow-[0_1px_0_rgba(20,33,26,0.04)] ${className}`}>{children}</div>;
}

export function Tag({ tone = "leaf", icon, children, className = "" }: { tone?: Tone; icon?: IconName; children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-0.5 font-bn text-xs font-semibold ${TAG[tone]} ${className}`}>
      {icon && <Icon name={icon} size={13} />}
      {children}
    </span>
  );
}

export function IconTile({ name, tone = "leaf", size = 40 }: { name: IconName; tone?: Tone; size?: number }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-2xl ${ICO[tone]}`} style={{ width: size, height: size }}>
      <Icon name={name} size={Math.round(size * 0.5)} />
    </span>
  );
}

/** Title in the chosen language with the other language as a small subtitle. */
export function Bi({ bn, en, className = "", size = "md" }: { bn: ReactNode; en: ReactNode; className?: string; size?: "sm" | "md" | "lg" }) {
  const t = size === "lg" ? "text-xl" : size === "sm" ? "text-sm" : "text-base";
  return (
    <div className={className}>
      <div className={`font-bn font-semibold leading-snug ${t}`}>
        <T bn={bn} en={en} />
      </div>
      <div className="font-bn text-xs text-ink-500">
        <T bn={en} en={bn} />
      </div>
    </div>
  );
}

export function CardHead({ bn, en, right }: { bn: ReactNode; en: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <Bi bn={bn} en={en} size="lg" />
      {right}
    </div>
  );
}

export function Stat({ value, label, tone }: { value: ReactNode; label: ReactNode; tone?: "leaf" | "clay" | "river" | "muted" }) {
  const c = tone === "leaf" ? "text-leaf-600" : tone === "clay" ? "text-clay-500" : tone === "river" ? "text-river-500" : tone === "muted" ? "text-ink-400" : "text-ink-900";
  return (
    <div className="min-w-0 flex-1">
      <div className={`font-display text-2xl font-semibold tabular-nums ${c}`}>{value}</div>
      <div className="font-bn text-xs leading-snug text-ink-500">{label}</div>
    </div>
  );
}

export function Bar({ pct, color = "bg-leaf-500", className = "" }: { pct: number; color?: string; className?: string }) {
  return (
    <div className={`h-2 overflow-hidden rounded-full bg-cream-200 ${className}`}>
      <span className={`block h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function DemoBadge({ children = <T bn="নমুনা ডেটা · সিমুলেটেড ডেমো" en="Simulated demo data" /> }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-sun-500/60 bg-sun-100/70 px-3 py-1 font-bn text-[11px] font-semibold text-sun-600">
      <span className="h-1.5 w-1.5 rounded-full bg-sun-500" />
      {children}
    </span>
  );
}

export function Button({ children, variant = "primary", icon, href, className = "" }: { children: ReactNode; variant?: "primary" | "ghost" | "paddy" | "dark"; icon?: IconName; href?: string; className?: string }) {
  const v = {
    primary: "bg-leaf-600 text-white hover:bg-leaf-700",
    ghost: "border border-cream-300 bg-cream-50 text-forest-800 hover:bg-cream-100",
    paddy: "bg-paddy-400 text-forest-900 hover:bg-paddy-300",
    dark: "bg-forest-900 text-cream-50 hover:bg-forest-800",
  }[variant];
  const cls = `inline-flex h-11 items-center justify-center gap-2 rounded-2xl px-5 font-bn text-sm font-semibold transition-colors ${v} ${className}`;
  const inner = (
    <>
      {icon && <Icon name={icon} size={18} />}
      {children}
    </>
  );
  return href ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <button type="button" className={cls}>
      {inner}
    </button>
  );
}

export function Kicker({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className={`inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] ${dark ? "text-paddy-300" : "text-leaf-600"}`}>
      <span className={`h-px w-6 ${dark ? "bg-paddy-300" : "bg-leaf-600"}`} />
      {children}
    </div>
  );
}
