/** Original illustrated rice-leaf "photos" for the Crop Doctor demo (not real field images). */
export function LeafPhoto({ variant, className = "" }: { variant: "brown" | "blast" | "unknown"; className?: string }) {
  const spots =
    variant === "brown"
      ? [
          [120, 148, 9, 5],
          [168, 118, 7, 4],
          [205, 104, 10, 5.5],
          [245, 78, 6, 3.5],
          [88, 170, 6, 3.5],
          [272, 66, 5, 3],
        ]
      : variant === "blast"
        ? [
            [130, 140, 18, 5],
            [210, 98, 22, 5.5],
            [270, 66, 12, 3.5],
          ]
        : [];
  const blur = variant === "unknown";
  return (
    <svg viewBox="0 0 360 230" className={className} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustrated rice leaf sample">
      <defs>
        <linearGradient id={`bg-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={blur ? "#2f3a2a" : "#3b5a2c"} />
          <stop offset="1" stopColor={blur ? "#161c14" : "#1b3117"} />
        </linearGradient>
        <linearGradient id={`lf-${variant}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7fb24a" />
          <stop offset=".5" stopColor="#9ccb5a" />
          <stop offset="1" stopColor="#6ea23f" />
        </linearGradient>
        <filter id="blurry">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>
      <rect width="360" height="230" fill={`url(#bg-${variant})`} />
      <path d="M-20 260 Q120 140 380 -10" stroke="#4d7a35" strokeWidth="16" fill="none" opacity=".5" />
      <path d="M-20 60 Q160 130 380 250" stroke="#2f5224" strokeWidth="22" fill="none" opacity=".55" />
      <g filter={blur ? "url(#blurry)" : undefined} opacity={blur ? 0.8 : 1}>
        <path d="M10 200 Q170 70 350 28 Q190 115 20 214 z" fill={`url(#lf-${variant})`} />
        <path d="M14 206 Q180 95 350 28" stroke="#5e8f33" strokeWidth="1.6" fill="none" />
        {spots.map(([x, y, rx, ry], i) =>
          variant === "blast" ? (
            <g key={i} transform={`rotate(-29 ${x} ${y})`}>
              <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#d8d2b8" stroke="#6b4a2a" strokeWidth="1.8" />
              <ellipse cx={x} cy={y} rx={rx * 0.5} ry={ry * 0.35} fill="#a8a28a" />
            </g>
          ) : (
            <g key={i} transform={`rotate(-29 ${x} ${y})`}>
              <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#8a5a2b" stroke="#5e3a17" strokeWidth="1.2" />
              <ellipse cx={x} cy={y} rx={rx * 0.4} ry={ry * 0.4} fill="#d9b25a" opacity=".55" />
            </g>
          ),
        )}
      </g>
      <g stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".9">
        <path d="M70 40h-24v24M290 40h24v24M70 190h-24v-24M290 190h24v-24" />
      </g>
    </svg>
  );
}
