const DIGITS = "০১২৩৪৫৬৭৮৯";

/** Convert ASCII digits to Bangla digits: bn("1,320") → "১,৩২০" */
export function bn(value: string | number): string {
  return String(value).replace(/[0-9]/g, (d) => DIGITS[Number(d)]);
}

/** Format a number with thousands separators and Bangla digits: taka(38000) → "৳৩৮,০০০" */
export function taka(value: number): string {
  return `৳${bn(value.toLocaleString("en-US"))}`;
}

/** Deterministic PRNG (mulberry32) so generated visuals render identically on every build. */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
