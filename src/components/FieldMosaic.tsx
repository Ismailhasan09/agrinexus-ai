import { seeded } from "@/lib/bn";
import { SvgT, type Str } from "./T";

/**
 * Original, procedurally generated "satellite" patchwork of paddy fields.
 * It is an illustration for the static prototype — NOT real Sentinel-2 imagery.
 */

type Stop = [number, [number, number, number]];

const NDVI: Stop[] = [
  [0.15, [197, 87, 59]],
  [0.35, [226, 160, 62]],
  [0.52, [222, 214, 96]],
  [0.68, [116, 190, 78]],
  [0.85, [27, 112, 58]],
];

const TRUE: Stop[] = [
  [0.15, [146, 126, 92]],
  [0.35, [158, 150, 104]],
  [0.52, [118, 138, 80]],
  [0.68, [80, 120, 60]],
  [0.85, [46, 92, 46]],
];

function ramp(stops: Stop[], v: number) {
  const x = Math.min(stops[stops.length - 1][0], Math.max(stops[0][0], v));
  for (let i = 0; i < stops.length - 1; i++) {
    const [a, ca] = stops[i];
    const [b, cb] = stops[i + 1];
    if (x <= b) {
      const t = (x - a) / (b - a);
      const c = ca.map((c0, k) => Math.round(c0 + (cb[k] - c0) * t));
      return `rgb(${c[0]},${c[1]},${c[2]})`;
    }
  }
  const c = stops[stops.length - 1][1];
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

export const ndviColor = (v: number) => ramp(NDVI, v);
export const NDVI_STOPS = NDVI;

type Pt = [number, number];

function inside([x, y]: Pt, poly: Pt[]) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

export function FieldMosaic({
  width = 640,
  height = 520,
  cols = 9,
  rows = 8,
  seed = 11,
  mode = "ndvi",
  farm = [4, 3],
  pixel = 9,
  dimOthers = false,
  label,
  className = "",
  id = "fm",
}: {
  width?: number;
  height?: number;
  cols?: number;
  rows?: number;
  seed?: number;
  mode?: "ndvi" | "true";
  farm?: [number, number];
  pixel?: number;
  dimOthers?: boolean;
  label?: string | Str;
  className?: string;
  id?: string;
}) {
  const rnd = seeded(seed);
  const pad = 2;
  const cw = (width * 1.35) / cols;
  const ch = (height * 1.35) / rows;
  const ox = -width * 0.18;
  const oy = -height * 0.18;
  const color = mode === "ndvi" ? ndviColor : (v: number) => ramp(TRUE, v);

  // jittered vertex grid → organic field boundaries
  const V: Pt[][] = [];
  for (let r = 0; r <= rows + pad; r++) {
    V[r] = [];
    for (let c = 0; c <= cols + pad; c++) {
      V[r][c] = [ox + c * cw + (rnd() - 0.5) * cw * 0.42, oy + r * ch + (rnd() - 0.5) * ch * 0.42];
    }
  }

  const parcels: { pts: Pt[]; fill: string; strips: number; angle: number }[] = [];
  for (let r = 0; r < rows + pad; r++) {
    for (let c = 0; c < cols + pad; c++) {
      const kind = rnd();
      const v = kind < 0.58 ? 0.64 + rnd() * 0.18 : kind < 0.78 ? 0.46 + rnd() * 0.14 : kind < 0.93 ? 0.2 + rnd() * 0.14 : 0.36 + rnd() * 0.1;
      parcels.push({ pts: [V[r][c], V[r][c + 1], V[r + 1][c + 1], V[r + 1][c]], fill: color(v), strips: Math.floor(rnd() * 3), angle: rnd() * 180 });
    }
  }

  const [fc, fr] = farm;
  const fp: Pt[] = [V[fr][fc], V[fr][fc + 1], V[fr + 1][fc + 1], V[fr + 1][fc]];
  const minX = Math.min(...fp.map((p) => p[0]));
  const maxX = Math.max(...fp.map((p) => p[0]));
  const minY = Math.min(...fp.map((p) => p[1]));
  const maxY = Math.max(...fp.map((p) => p[1]));
  const stress = fp[1]; // north-east corner
  const diag = Math.hypot(maxX - minX, maxY - minY);
  const cells: { x: number; y: number; f: string }[] = [];
  const prnd = seeded(seed * 7 + 3);
  for (let x = minX; x < maxX; x += pixel) {
    for (let y = minY; y < maxY; y += pixel) {
      const cx = x + pixel / 2;
      const cy = y + pixel / 2;
      if (!inside([cx, cy], fp) && !inside([x, y], fp) && !inside([x + pixel, y + pixel], fp)) continue;
      const d = Math.hypot(cx - stress[0], cy - stress[1]) / diag;
      const v = 0.72 + (prnd() - 0.5) * 0.09 - Math.max(0, 0.55 - d) * 0.75;
      cells.push({ x, y, f: color(v) });
    }
  }

  const pstr = (pts: Pt[]) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const center: Pt = [fp.reduce((s, p) => s + p[0], 0) / 4, fp.reduce((s, p) => s + p[1], 0) / 4];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Simulated satellite view of rice fields with crop-health colouring">
      <defs>
        <clipPath id={`${id}-farm`}>
          <polygon points={pstr(fp)} />
        </clipPath>
        <pattern id={`${id}-rows`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="rgba(0,0,0,0.10)" strokeWidth="2" />
        </pattern>
        <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(255,255,255,0.08)" />
          <stop offset="1" stopColor="rgba(0,0,0,0.22)" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill={mode === "ndvi" ? "#3e5a33" : "#6b7a50"} />
      <g opacity={dimOthers ? 0.55 : 1}>
        {parcels.map((p, i) => (
          <g key={i}>
            <polygon points={pstr(p.pts)} fill={p.fill} stroke="rgba(18,30,20,0.45)" strokeWidth="1.2" />
            {p.strips > 0 && <polygon points={pstr(p.pts)} fill={`url(#${id}-rows)`} />}
          </g>
        ))}
      </g>
      <path
        d={`M${-20} ${height * 0.84} C ${width * 0.2} ${height * 0.74}, ${width * 0.38} ${height * 0.98}, ${width * 0.6} ${height * 0.86} S ${width * 0.9} ${height * 0.72}, ${width + 20} ${height * 0.78}`}
        stroke="#4f7f9b"
        strokeWidth="20"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M${-20} ${height * 0.84} C ${width * 0.2} ${height * 0.74}, ${width * 0.38} ${height * 0.98}, ${width * 0.6} ${height * 0.86} S ${width * 0.9} ${height * 0.72}, ${width + 20} ${height * 0.78}`}
        stroke="#7fa9c0"
        strokeWidth="4"
        fill="none"
        opacity="0.6"
      />
      <path d={`M${width * 0.08} -10 L ${width * 0.16} ${height + 10}`} stroke="#d8cfb4" strokeWidth="3.5" opacity="0.8" />
      <rect width={width} height={height} fill={`url(#${id}-shade)`} />
      <g clipPath={`url(#${id}-farm)`}>
        {cells.map((c, i) => (
          <rect key={i} x={c.x.toFixed(1)} y={c.y.toFixed(1)} width={pixel + 0.4} height={pixel + 0.4} fill={c.f} />
        ))}
      </g>
      <polygon points={pstr(fp)} fill="none" stroke="#fff" strokeWidth="2.4" strokeDasharray="8 6" />
      <circle cx={stress[0] - diag * 0.12} cy={stress[1] + diag * 0.12} r={diag * 0.16} fill="none" stroke="#fff" strokeWidth="2" />
      {label && (
        <g transform={`translate(${center[0]} ${center[1]})`}>
          <rect x={-52} y={-15} width={104} height={30} rx={15} fill="rgba(7,22,13,0.82)" />
          <SvgT t={label} x={0} y={5} textAnchor="middle" fontSize="13" fontWeight="600" fill="#fff" style={{ fontFamily: "var(--font-anek)" }} />
        </g>
      )}
    </svg>
  );
}
