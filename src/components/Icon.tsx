import type { ReactNode } from "react";

const P = (d: string) => <path d={d} />;

const ICONS: Record<string, ReactNode> = {
  home: P("M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"),
  leaf: (<>{P("M4 20c0-9.5 6.5-16 16-16 0 9.5-6.5 16-16 16z")}{P("M4 20 14 10")}</>),
  map: (<>{P("M9 4 3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5z")}{P("M9 4v13.5M15 6.5V20")}</>),
  store: (<>{P("M3.5 9 5 4h14l1.5 5")}{P("M3.5 9h17v1.5a3 3 0 0 1-5.67 1.35 3 3 0 0 1-5.66 0A3 3 0 0 1 3.5 10.5z")}{P("M5 13.5V20h14v-6.5")}{P("M10 20v-4h4v4")}</>),
  passport: (<><rect x="5" y="3" width="14" height="18" rx="2" /><circle cx="12" cy="10" r="3" />{P("M9 16h6")}</>),
  bell: (<>{P("M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15z")}{P("M10 20.5a2 2 0 0 0 4 0")}</>),
  back: P("M15 5l-7 7 7 7"),
  arrow: (<>{P("M5 12h14")}{P("m13 6 6 6-6 6")}</>),
  search: (<><circle cx="11" cy="11" r="6.5" />{P("m20 20-4.2-4.2")}</>),
  camera: (<>{P("M4 8h3l2-3h6l2 3h3v11H4z")}<circle cx="12" cy="13" r="3.5" /></>),
  upload: (<>{P("M12 16V4")}{P("m7 9 5-5 5 5")}{P("M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3")}</>),
  drop: P("M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"),
  news: (<><rect x="3.5" y="5" width="13" height="14" rx="1.5" />{P("M16.5 9H20v8.5a1.5 1.5 0 0 1-3 0V9")}{P("M6.5 9h7M6.5 12h7M6.5 15h4")}</>),
  planner: (<><rect x="4" y="5" width="16" height="15" rx="2" />{P("M4 10h16M9 3v4M15 3v4")}{P("M8 14h3M8 17h6")}</>),
  sat: (<>{P("m6.5 3.5 4 4-3 3-4-4z")}{P("m16.5 13.5 4 4-3 3-4-4z")}<rect x="9" y="9" width="6" height="6" rx="1" transform="rotate(45 12 12)" />{P("M20 4.5a6 6 0 0 0-3-1")}</>),
  phone: P("M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z"),
  plus: P("M12 5v14M5 12h14"),
  check: P("m5 12.5 4.5 4.5L19 7.5"),
  shield: (<>{P("M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6z")}{P("m9 12 2 2 4-4")}</>),
  cloud: (<>{P("M7 15.5a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8a3.75 3.75 0 0 1 .5 7.5z")}{P("M8.5 18.5l-1 2M12.5 18.5l-1 2M16.5 18.5l-1 2")}</>),
  alert: (<>{P("M12 4 2.5 20h19z")}{P("M12 10v4.5M12 17.2v.1")}</>),
  chev: P("m9 6 6 6-6 6"),
  down: P("m6 9 6 6 6-6"),
  share: (<><circle cx="6" cy="12" r="2.5" /><circle cx="17" cy="6" r="2.5" /><circle cx="17" cy="18" r="2.5" />{P("m8.2 10.8 6.6-3.6M8.2 13.2l6.6 3.6")}</>),
  download: P("M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"),
  layers: (<>{P("m12 4 9 5-9 5-9-5z")}{P("m3 14 9 5 9-5")}</>),
  chat: (<>{P("M4 5h16v11H9l-5 4z")}{P("M8 9.5h8M8 12.5h5")}</>),
  pin: (<>{P("M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z")}<circle cx="12" cy="10" r="2.3" /></>),
  link: P("M14 5h5v5M19 5l-8 8M17 14v5H5V7h5"),
  lock: (<><rect x="5" y="10.5" width="14" height="10" rx="2" />{P("M8 10.5V8a4 4 0 0 1 8 0v2.5")}</>),
  sliders: (<>{P("M4 7h10M18 7h2M4 17h4M12 17h8")}<circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></>),
  pump: (<>{P("M4 20V9h7v11M3 20h18")}{P("M11 12h4a2 2 0 0 1 2 2v2")}{P("M17 16s-1.5 1.7-1.5 2.6a1.5 1.5 0 0 0 3 0c0-.9-1.5-2.6-1.5-2.6z")}{P("M6 9V5h3v4")}</>),
  edit: (<>{P("M4 20h4L19 9l-4-4L4 16z")}{P("m13.5 6.5 4 4")}</>),
  calendar: (<><rect x="4" y="5" width="16" height="15" rx="2" />{P("M4 10h16M9 3v4M15 3v4")}</>),
  sparkle: P("M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"),
  users: (<><circle cx="9" cy="8" r="3.5" />{P("M2.5 20a6.5 6.5 0 0 1 13 0")}{P("M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6")}</>),
  chart: (<>{P("M4 4v16h16")}{P("m8 14 3.5-4 3 2.5L19 7")}</>),
  globe: (<><circle cx="12" cy="12" r="8.5" />{P("M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z")}</>),
  taka: (<><circle cx="12" cy="12" r="8.5" /><text x="12" y="16.6" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="currentColor" stroke="none">৳</text></>),
  wifi: (<>{P("M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0")}<circle cx="12" cy="19.2" r=".9" fill="currentColor" /></>),
  thermo: (<>{P("M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z")}{P("M12 9v7")}</>),
  menu: P("M4 7h16M4 12h16M4 17h16"),
  sun: (<><circle cx="12" cy="12" r="4" />{P("M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4")}</>),
  x: P("M6 6l12 12M18 6 6 18"),
  github: P("M9 19c-4 1.3-4-2-6-2.5m12 5v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.5 2.1 5.5 2.4 5.5 2.4a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 8.8c0 4.6 2.8 5.7 5.5 6a3 3 0 0 0-.8 2.2V21"),
};

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 20, className = "", strokeWidth = 1.8 }: { name: IconName; size?: number; className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}
