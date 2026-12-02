"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "./Icon";
import { LangToggle } from "./LangToggle";
import { Logo } from "./Logo";
import { T } from "./T";

export const NAV: { href: string; icon: IconName; bn: string; en: string; mobile?: boolean }[] = [
  { href: "/app/", icon: "home", bn: "হোম", en: "Dashboard", mobile: true },
  { href: "/app/crop-doctor/", icon: "leaf", bn: "ফসলের ডাক্তার", en: "Crop Doctor", mobile: true },
  { href: "/app/satellite/", icon: "map", bn: "স্যাটেলাইট", en: "Satellite", mobile: true },
  { href: "/app/planner/", icon: "planner", bn: "ফসল পরিকল্পনা", en: "Crop Planner" },
  { href: "/app/market/", icon: "store", bn: "কৃষি বাজার", en: "Marketplace", mobile: true },
  { href: "/app/news/", icon: "news", bn: "কৃষি সংবাদ", en: "Agri News" },
  { href: "/app/passport/", icon: "passport", bn: "পাসপোর্ট", en: "Farm Passport", mobile: true },
];

const SHORT: Record<string, { bn: string; en: string }> = {
  "/app/": { bn: "হোম", en: "Home" },
  "/app/crop-doctor/": { bn: "ডাক্তার", en: "Doctor" },
  "/app/satellite/": { bn: "মানচিত্র", en: "Map" },
  "/app/market/": { bn: "বাজার", en: "Market" },
  "/app/passport/": { bn: "পাসপোর্ট", en: "Passport" },
};

function useActive() {
  const path = usePathname() || "/app/";
  const norm = path.endsWith("/") ? path : `${path}/`;
  return (href: string) => (href === "/app/" ? norm === "/app/" : norm.startsWith(href));
}

export function Sidebar() {
  const isActive = useActive();
  return (
    <aside className="sticky top-0 hidden h-screen w-[264px] shrink-0 flex-col bg-forest-900 px-4 py-5 text-cream-100 lg:flex">
      <Link href="/" className="px-2">
        <Logo dark />
      </Link>
      <LangToggle dark className="mt-5 self-start" />
      <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-paddy-400 font-bn text-lg font-bold text-forest-900">র</span>
          <div className="min-w-0">
            <div className="truncate font-bn font-semibold">
              <T bn="রহিম উদ্দিন" en="Rahim Uddin" />
            </div>
            <div className="truncate font-bn text-xs text-cream-200/60">
              <T bn="উত্তর মাঠ · কুড়িগ্রাম" en="North field · Kurigram" />
            </div>
          </div>
        </div>
      </div>
      <nav className="mt-6 flex flex-1 flex-col gap-1">
        {NAV.map((n) => {
          const on = isActive(n.href);
          return (
            <a
              key={n.href}
              href={n.href}
              className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${on ? "bg-paddy-400 text-forest-900" : "text-cream-200/80 hover:bg-white/5 hover:text-cream-50"}`}
            >
              <Icon name={n.icon} size={20} />
              <span className="min-w-0">
                <span className="block font-bn text-[15px] font-semibold leading-tight">
                  <T bn={n.bn} en={n.en} />
                </span>
                <span className={`block font-bn text-[11px] ${on ? "text-forest-800/70" : "text-cream-200/45"}`}>
                  <T bn={n.en} en={n.bn} />
                </span>
              </span>
            </a>
          );
        })}
      </nav>
      <div className="rounded-2xl border border-dashed border-sun-500/40 bg-sun-500/10 p-3 text-xs leading-relaxed text-sun-100">
        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-sun-500">Static prototype</div>
        <div className="mt-1 font-bn">
          <T bn="সব তথ্য নমুনা — কোনো সার্ভার বা API সংযোগ নেই।" en="All data is sample data — no server or API connection." />
        </div>
      </div>
    </aside>
  );
}

export function BottomNav() {
  const isActive = useActive();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-cream-200 bg-cream-50/95 px-2 pb-5 pt-2 backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-md justify-around">
        {NAV.filter((n) => n.mobile).map((n) => {
          const on = isActive(n.href);
          return (
            <a key={n.href} href={n.href} className={`flex w-16 flex-col items-center gap-1 font-bn text-[11px] ${on ? "font-bold text-forest-800" : "text-ink-400"}`}>
              <span className={`grid h-8 w-14 place-items-center rounded-full ${on ? "bg-paddy-300" : ""}`}>
                <Icon name={n.icon} size={21} />
              </span>
              <T {...SHORT[n.href]} />
            </a>
          );
        })}
      </div>
    </nav>
  );
}

export function MobileTop() {
  return (
    <div className="sticky top-0 z-30 flex items-center justify-between border-b border-cream-200 bg-cream-100/90 px-4 py-3 backdrop-blur lg:hidden">
      <Link href="/">
        <Logo compact />
      </Link>
      <div className="flex items-center gap-2">
        <LangToggle />
        <a href="/app/news/" className="relative grid h-10 w-10 place-items-center rounded-xl border border-cream-200 bg-cream-50" aria-label="Notifications">
        <Icon name="bell" size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-clay-500 ring-2 ring-cream-50" />
        </a>
      </div>
    </div>
  );
}
