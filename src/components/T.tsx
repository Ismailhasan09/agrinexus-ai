import type { ReactNode, SVGProps } from "react";
import { bn as toBn } from "@/lib/bn";

/**
 * Bilingual text. Both languages are rendered into the static HTML and CSS
 * shows the one picked in the language switch (html[data-lang]). This keeps the
 * site fully static — no server, no flash, no hydration mismatch.
 */
export type Txt = { bn: ReactNode; en: ReactNode };
export type Str = { bn: string; en: string };

export function T({ bn, en }: Txt) {
  return (
    <>
      <span className="l-bn">{bn}</span>
      <span className="l-en">{en}</span>
    </>
  );
}

/** The same text in the *other* language — used for small secondary captions. */
export function Alt({ bn, en }: Txt) {
  return <T bn={en} en={bn} />;
}

/** A number: Bangla digits in Bangla mode, Latin digits in English mode. */
export function N({ v }: { v: string | number }) {
  return <T bn={toBn(v)} en={String(v)} />;
}

/** Taka amount with thousands separators: ৳৩৮,০০০ / ৳38,000 */
export function Tk({ v }: { v: number }) {
  const s = Math.round(v).toLocaleString("en-US");
  return <T bn={`৳${toBn(s)}`} en={`৳${s}`} />;
}

/** Bilingual SVG <text>. */
export function SvgT({ t, ...props }: { t: string | Str } & SVGProps<SVGTextElement>) {
  if (typeof t === "string") return <text {...props}>{t}</text>;
  const f = props.style?.fontFamily;
  return (
    <>
      <text {...props} className={`l-bn ${props.className ?? ""}`} style={{ ...props.style, fontFamily: `${f ?? "inherit"}, var(--font-anek)` }}>
        {t.bn}
      </text>
      <text {...props} className={`l-en ${props.className ?? ""}`} style={{ ...props.style, fontFamily: f === "var(--font-anek)" ? "var(--font-inter)" : f }}>
        {t.en}
      </text>
    </>
  );
}
