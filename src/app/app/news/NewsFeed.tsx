"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { T } from "@/components/T";
import { Card, IconTile, Tag } from "@/components/ui";
import { news } from "@/data/sample";

const CATS = [
  { id: "all", bn: "সব", en: "All" },
  { id: "Weather", bn: "আবহাওয়া", en: "Weather" },
  { id: "Prices", bn: "বাজারদর", en: "Prices" },
  { id: "Support", bn: "প্রণোদনা", en: "Support" },
  { id: "Pests & disease", bn: "রোগবালাই", en: "Pests & disease" },
];

/** UI-only category filter over sample headlines. No feed is fetched. */
export function NewsFeed() {
  const [cat, setCat] = useState("all");
  const items = news.filter((n) => cat === "all" || n.tag.en === cat);
  const lead = cat === "all";
  return (
    <>
      <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto">
        {CATS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            className={`shrink-0 rounded-full border px-4 py-2 font-bn text-sm transition-colors ${cat === c.id ? "border-forest-900 bg-forest-900 font-semibold text-paddy-300" : "border-cream-200 bg-cream-50 text-ink-700 hover:border-cream-300"}`}
          >
            <T bn={c.bn} en={c.en} />
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((n, i) => (
          <Card key={n.h.en} className={`overflow-hidden ${i === 0 && lead ? "md:col-span-2" : ""}`}>
            {n.photo && <Photo p={n.photo} width={i === 0 && lead ? 1280 : 960} className={`-mx-5 -mt-5 mb-4 ${i === 0 && lead ? "h-56 sm:h-72" : "h-44"}`} />}
            <div className="flex items-center justify-between gap-3">
              <Tag tone={n.tone} icon={n.icon}>
                <T {...n.tag} />
              </Tag>
              <span className="font-bn text-xs text-ink-400">
                <T {...n.t} />
              </span>
            </div>
            <div className="mt-3 flex gap-4">
              {i === 0 && lead && !n.photo && <IconTile name={n.icon} tone={n.tone} size={56} />}
              <h3 className={`font-bn font-bold leading-snug ${i === 0 && lead ? "text-2xl" : "text-lg"}`}>
                <T {...n.h} />
              </h3>
            </div>
            <div className="mt-4 rounded-2xl bg-leaf-50 px-4 py-3">
              <div className="flex items-center gap-1.5 font-bn text-xs font-bold text-leaf-700">
                <Icon name="sparkle" size={13} /> <T bn={`AI সারাংশ · আপনার জন্য কেন: ${n.why.bn}`} en={`AI summary · why you see this: ${n.why.en}`} />
              </div>
              <p className="mt-1 font-bn text-[15px] leading-relaxed">
                <T {...n.s} />
              </p>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-ink-400">
              <span className="font-bn">
                <T bn="উৎস: নমুনা ফিড" en="Source: sample feed" />
              </span>
              <span className="inline-flex items-center gap-1 font-bn text-sm font-semibold text-leaf-600">
                <T bn="মূল খবর পড়ুন" en="Read original" /> <Icon name="link" size={14} />
              </span>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
