/** Original flat illustrations used as listing thumbnails in the static prototype. */
export function ProduceArt({ kind, className = "" }: { kind: "rice" | "veg" | "potato"; className?: string }) {
  if (kind === "veg") {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <rect width="120" height="120" fill="#e3efd6" />
        <circle cx="96" cy="22" r="30" fill="#d4e7bf" />
        <path d="M18 78 Q12 42 40 48 Q38 20 60 36 Q82 20 80 48 Q108 42 102 78z" fill="#5f9a3e" />
        {[
          [46, 70, 13],
          [72, 70, 13],
          [59, 60, 14],
          [52, 82, 11],
          [68, 82, 11],
          [60, 74, 12],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#f7f2e2" stroke="#ddd3b5" strokeWidth="1.2" />
        ))}
        <path d="M18 78 Q32 100 60 102 Q88 100 102 78" fill="#467f2c" />
      </svg>
    );
  }
  if (kind === "potato") {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <rect width="120" height="120" fill="#f1e6d2" />
        <circle cx="24" cy="24" r="30" fill="#ead9bb" />
        {[
          [44, 70, 22, 16, -12],
          [76, 64, 20, 15, 14],
          [60, 88, 21, 14, 4],
        ].map(([x, y, rx, ry, a], i) => (
          <g key={i} transform={`rotate(${a} ${x} ${y})`}>
            <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#c99a5b" stroke="#9a6f37" strokeWidth="1.5" />
            <circle cx={x - 6} cy={y - 3} r="1.6" fill="#8d6431" />
            <circle cx={x + 7} cy={y + 2} r="1.4" fill="#8d6431" />
          </g>
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect width="120" height="120" fill="#f3e8c9" />
      <circle cx="98" cy="20" r="28" fill="#eadcae" />
      <path d="M30 106 Q22 62 38 44 L82 44 Q98 62 90 106z" fill="#c9a56a" stroke="#9c7a43" strokeWidth="2" />
      <path d="M34 44 Q60 30 86 44" fill="#e8d4a0" stroke="#9c7a43" strokeWidth="2" />
      {Array.from({ length: 12 }).map((_, i) => {
        const x = 40 + (i % 6) * 8;
        const y = 40 - Math.floor(i / 6) * 4;
        return <ellipse key={i} cx={x} cy={y} rx="3.4" ry="1.8" fill="#e5c46a" transform={`rotate(${i * 27} ${x} ${y})`} />;
      })}
      <path d="M42 74h36" stroke="#9c7a43" strokeWidth="2" />
      <text x="60" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6a4f22" style={{ fontFamily: "var(--font-anek)" }}>
        ধান
      </text>
    </svg>
  );
}
