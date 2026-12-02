/** Small dependency-free SVG charts for the static prototype. */
import { SvgT, type Str } from "./T";

type Label = string | Str;

export function Sparkline({ values, width = 120, height = 40, color = "#c3e468", min = 0.2, max = 0.85 }: { values: number[]; width?: number; height?: number; color?: string; min?: number; max?: number }) {
  const pts = values.map((v, i) => [(i * width) / (values.length - 1), height - ((v - min) / (max - min)) * height] as const);
  const d = "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L");
  const last = pts[pts.length - 1];
  return (
    <svg width={width} height={height + 8} viewBox={`0 -4 ${width} ${height + 8}`} aria-hidden="true">
      <path d={d} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last[0]} cy={last[1]} r="4" fill="#fff" stroke={color} strokeWidth="2" />
    </svg>
  );
}

type Series = { values: (number | null)[]; color: string; dashed?: boolean; dots?: boolean };

export function LineChart({
  series,
  xLabels,
  yTicks,
  min,
  max,
  width = 560,
  height = 200,
  markers = [],
}: {
  series: Series[];
  xLabels: Label[];
  yTicks: number[];
  min: number;
  max: number;
  width?: number;
  height?: number;
  markers?: { index: number; label: Label; value: number }[];
}) {
  const pl = 34;
  const pr = 12;
  const pt = 18;
  const pb = 26;
  const n = series[0].values.length;
  const X = (i: number) => pl + (i * (width - pl - pr)) / (n - 1);
  const Y = (v: number) => pt + ((max - v) / (max - min)) * (height - pt - pb);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="Trend chart">
      {yTicks.map((t) => (
        <g key={t}>
          <line x1={pl} x2={width - pr} y1={Y(t)} y2={Y(t)} stroke="#ece5d4" />
          <text x={pl - 8} y={Y(t) + 4} textAnchor="end" fontSize="11" fill="#8a9285" style={{ fontFamily: "var(--font-jetbrains)" }}>
            {t}
          </text>
        </g>
      ))}
      {xLabels.map((l, i) =>
        l ? (
          <SvgT key={i} t={l} x={X(i)} y={height - 6} textAnchor="middle" fontSize="12" fill="#8a9285" style={{ fontFamily: "var(--font-anek)" }} />
        ) : null,
      )}
      {series.map((s, si) => {
        const d = s.values
          .map((v, i) => (v === null ? null : `${X(i).toFixed(1)} ${Y(v).toFixed(1)}`))
          .filter(Boolean)
          .join(" L");
        return (
          <g key={si}>
            <path d={`M${d}`} fill="none" stroke={s.color} strokeWidth={s.dashed ? 2 : 3} strokeDasharray={s.dashed ? "6 5" : undefined} strokeLinejoin="round" strokeLinecap="round" />
            {s.dots && s.values.map((v, i) => (v === null ? null : <circle key={i} cx={X(i)} cy={Y(v)} r="4" fill={s.color} stroke="#fcfaf5" strokeWidth="2" />))}
          </g>
        );
      })}
      {markers.map((m, i) => (
        <g key={i} transform={`translate(${X(m.index)} ${Y(m.value)})`}>
          <circle r="6" fill="#fcfaf5" stroke="#8a9285" strokeWidth="1.6" strokeDasharray="2 2" />
          <SvgT t={m.label} y="-12" textAnchor="middle" fontSize="11" fill="#8a9285" style={{ fontFamily: "var(--font-anek)" }} />
        </g>
      ))}
    </svg>
  );
}

export function BarChart({
  values,
  labels,
  highlight = [],
  color = "#3678bf",
  highlightColor = "#d9921f",
  width = 560,
  height = 170,
  valueLabels = false,
  format = (v: number) => String(v),
}: {
  values: number[];
  labels: Record<number, Label>;
  highlight?: number[];
  color?: string;
  highlightColor?: string;
  width?: number;
  height?: number;
  valueLabels?: boolean;
  format?: (v: number) => string;
}) {
  const pb = 24;
  const pt = valueLabels ? 20 : 6;
  const n = values.length;
  const bw = width / n;
  const max = Math.max(...values);
  const H = (v: number) => (v / max) * (height - pb - pt);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="Bar chart">
      {values.map((v, i) => {
        const h = H(v);
        const x = i * bw + bw * 0.14;
        const w = bw * 0.72;
        const hl = highlight.includes(i);
        return (
          <g key={i}>
            <rect x={x} y={height - pb - h} width={w} height={h} rx={Math.min(6, w / 3)} fill={hl ? highlightColor : color} />
            {valueLabels && (
              <text x={x + w / 2} y={height - pb - h - 6} textAnchor="middle" fontSize="11" fill="#39463e" style={{ fontFamily: "var(--font-jetbrains)" }}>
                {format(v)}
              </text>
            )}
          </g>
        );
      })}
      {Object.entries(labels).map(([i, l]) => (
        <SvgT key={i} t={l} x={Number(i) * bw + bw / 2} y={height - 5} textAnchor="middle" fontSize="12" fill="#8a9285" style={{ fontFamily: "var(--font-anek)" }} />
      ))}
    </svg>
  );
}

export function Ring({ pct, size = 72, stroke = 8, color = "#c3e468", track = "rgba(255,255,255,0.18)", textColor = "#fff", label }: { pct: number; size?: number; stroke?: number; color?: string; track?: string; textColor?: string; label?: Label }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-label={`${pct}%`}>
      <circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
      <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeDasharray={`${(pct / 100) * c} ${c}`} strokeLinecap="round" transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <SvgT t={label ?? `${pct}%`} x="50%" y="50%" dy="0.35em" textAnchor="middle" fontSize={size * 0.24} fontWeight="700" fill={textColor} style={{ fontFamily: "var(--font-bricolage)" }} />
    </svg>
  );
}
