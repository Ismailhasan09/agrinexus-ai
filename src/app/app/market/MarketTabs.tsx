"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { ProduceArt } from "@/components/ProduceArt";
import { T, Tk } from "@/components/T";
import { Button, Card, Tag } from "@/components/ui";
import { listings } from "@/data/sample";

const TABS = [
  { id: "buy", bn: "কিনুন", en: "Buy" },
  { id: "sell", bn: "বিক্রি করুন", en: "Sell" },
  { id: "orders", bn: "আমার অর্ডার", en: "My orders" },
] as const;

const FILTERS = [
  { id: "all", bn: "সব", en: "All" },
  { id: "rice", bn: "ধান", en: "Paddy" },
  { id: "veg", bn: "সবজি", en: "Vegetables" },
  { id: "potato", bn: "আলু", en: "Potato" },
  { id: "near", bn: "২০ কিমির মধ্যে", en: "Within 20 km" },
  { id: "passport", bn: "পাসপোর্ট-যাচাইকৃত", en: "Passport-verified" },
] as const;

const BADGE = {
  sat: { tone: "river" as const, icon: "sat" as const, bn: "স্যাটেলাইট-যাচাই", en: "Satellite-checked" },
  health: { tone: "leaf" as const, icon: "shield" as const, bn: "স্বাস্থ্য পরীক্ষিত", en: "Health-checked" },
  passport: { tone: "paddy" as const, icon: "passport" as const, bn: "পাসপোর্ট ৮২%", en: "Passport 82%" },
};

const SELL_FORM = [
  { k: { bn: "ফসল", en: "Crop" }, v: { bn: "আমন ধান (স্বর্ণা)", en: "Aman paddy (Swarna)" } },
  { k: { bn: "পরিমাণ", en: "Quantity" }, v: { bn: "৪০ মণ", en: "40 maund" } },
  { k: { bn: "দাম (প্রতি মণ)", en: "Price (per maund)" }, v: { bn: "৳১,৩২০", en: "৳1,320" } },
  { k: { bn: "ফসল কাটার তারিখ", en: "Harvest date" }, v: { bn: "১০ ডিসেম্বর", en: "10 December" } },
];

const ORDERS = [
  { t: { bn: "আমন ধান · ৪০ মণ", en: "Aman paddy · 40 maund" }, who: { bn: "ক্রেতা: মেসার্স রহমান ট্রেডার্স", en: "Buyer: M/s Rahman Traders" }, s: { bn: "দর কষাকষি চলছে", en: "Negotiating" }, tone: "sun" as const },
  { t: { bn: "আলু বীজ · ২ মণ", en: "Seed potato · 2 maund" }, who: { bn: "বিক্রেতা: নুরুল ইসলাম", en: "Seller: Nurul Islam" }, s: { bn: "বিক্রি সম্পন্ন", en: "Completed" }, tone: "leaf" as const },
];

/** UI-only tabs and filters over sample listings. Nothing is saved or sent. */
export function MarketTabs() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("buy");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const shown = listings.filter((l) => (filter === "rice" || filter === "veg" || filter === "potato" ? l.kind === filter : true));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 rounded-2xl bg-cream-200 p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-xl px-4 py-2 text-left transition-colors ${tab === t.id ? "bg-cream-50 text-forest-900 shadow-sm" : "text-ink-500 hover:text-ink-900"}`}
            >
              <span className="block font-bn text-sm font-semibold leading-tight">
                <T bn={t.bn} en={t.en} />
              </span>
              <span className="block font-bn text-[10px] opacity-70">
                <T bn={t.en} en={t.bn} />
              </span>
            </button>
          ))}
        </div>
        <div className="flex h-12 min-w-[260px] flex-1 items-center gap-3 rounded-2xl border border-cream-200 bg-cream-50 px-4 text-ink-400 sm:max-w-sm">
          <Icon name="search" size={19} />
          <span className="flex-1 font-bn text-sm">
            <T bn="ফসল, জেলা বা বিক্রেতা খুঁজুন" en="Search crop, district or seller" />
          </span>
          <Icon name="sliders" size={19} />
        </div>
      </div>

      {tab === "buy" && (
        <>
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`shrink-0 rounded-full border px-4 py-2 font-bn text-sm transition-colors ${filter === f.id ? "border-forest-900 bg-forest-900 font-semibold text-paddy-300" : "border-cream-200 bg-cream-50 text-ink-700 hover:border-cream-300"}`}
              >
                <T bn={f.bn} en={f.en} />
              </button>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {shown.map((l) => (
              <Card key={l.name.en + l.seller.en} className="p-4">
                <div className="flex gap-4">
                  {l.photo ? (
                    <Photo p={l.photo} width={500} className="h-28 w-28 shrink-0 rounded-2xl" credit="none" />
                  ) : (
                    <ProduceArt kind={l.kind} className="h-28 w-28 shrink-0 rounded-2xl" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="font-bn text-lg font-bold leading-tight">
                      <T {...l.name} />
                    </div>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="font-display text-2xl font-semibold text-leaf-700">
                        <Tk v={l.price} />
                      </span>
                      <span className="font-bn text-sm text-ink-500">
                        <T bn={`/${l.unit.bn} · ${l.qty.bn}`} en={`/${l.unit.en} · ${l.qty.en}`} />
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-1 font-bn text-xs text-ink-500">
                      <Icon name="pin" size={13} /> <T bn={`${l.place.bn} · ${l.when.bn}`} en={`${l.place.en} · ${l.when.en}`} />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {l.fair ? (
                        <Tag tone="leaf" icon="check">
                          <T bn="বাজারদরের মধ্যে" en="Fair price" />
                        </Tag>
                      ) : (
                        <Tag tone="sun">
                          <T bn="▲ বাজারদরের চেয়ে ১১% বেশি" en="▲ 11% above market" />
                        </Tag>
                      )}
                      {l.badges.map((b) => (
                        <Tag key={b} tone={BADGE[b].tone} icon={BADGE[b].icon}>
                          <T bn={BADGE[b].bn} en={BADGE[b].en} />
                        </Tag>
                      ))}
                    </div>
                  </div>
                </div>
                {l.photo && (
                  <div className="mt-2 truncate text-[10px] text-ink-400">
                    Photo: {l.photo.author} · {l.photo.license} · Wikimedia Commons
                  </div>
                )}
                <div className="mt-3 flex items-center gap-2 border-t border-cream-200 pt-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-leaf-100 font-bn text-sm font-bold text-leaf-700">
                    <T bn={l.seller.bn[0]} en={l.seller.en[0]} />
                  </span>
                  <span className="flex-1 font-bn text-sm">
                    <T {...l.seller} />
                  </span>
                  <Button variant="ghost" icon="phone" className="h-9 px-3">
                    <T bn="কল" en="Call" />
                  </Button>
                  <Button className="h-9 px-4">
                    <T bn="দর প্রস্তাব" en="Make offer" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      {tab === "sell" && (
        <Card className="mx-auto max-w-2xl">
          <div className="font-bn text-xl font-bold">
            <T bn="নতুন বিজ্ঞাপন দিন" en="Create a listing" />
          </div>
          <div className="font-bn text-xs text-ink-500">
            <T bn="ফর্মের নমুনা (জমা হয় না)" en="Form preview (not submitted)" />
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {SELL_FORM.map((f) => (
              <div key={f.k.en} className="rounded-2xl border border-cream-200 bg-cream-100 px-4 py-3">
                <div className="font-bn text-xs text-ink-400">
                  <T {...f.k} />
                </div>
                <div className="font-bn font-semibold">
                  <T {...f.v} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-2xl bg-leaf-50 px-4 py-3 font-bn text-sm text-leaf-700">
            <T bn="✓ আজকের বাজারদর ৳১,২৫০–১,৩৫০ — আপনার দাম ন্যায্য সীমার মধ্যে।" en="✓ Today's market price is ৳1,250–1,350 — your price is within the fair range." />
          </div>
          <div className="mt-3 rounded-2xl border border-dashed border-cream-300 px-4 py-3 font-bn text-sm text-ink-500">
            <T bn="পাসপোর্ট থেকে যাচাই ব্যাজ স্বয়ংক্রিয়ভাবে যুক্ত হবে: স্যাটেলাইট-যাচাই · স্বাস্থ্য পরীক্ষিত" en="Trust badges are added automatically from your passport: satellite-checked · health-checked" />
          </div>
          <Button icon="plus" className="mt-5 w-full">
            <T bn="বিজ্ঞাপন প্রকাশ করুন" en="Publish listing" />
          </Button>
        </Card>
      )}

      {tab === "orders" && (
        <Card className="mx-auto max-w-2xl">
          <div className="font-bn text-xl font-bold">
            <T bn="আমার অর্ডার" en="My orders" />
          </div>
          <div className="mt-4 divide-y divide-cream-200">
            {ORDERS.map((o) => (
              <div key={o.t.en} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <div className="font-bn font-semibold">
                    <T {...o.t} />
                  </div>
                  <div className="font-bn text-xs text-ink-500">
                    <T {...o.who} />
                  </div>
                </div>
                <Tag tone={o.tone}>
                  <T {...o.s} />
                </Tag>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
