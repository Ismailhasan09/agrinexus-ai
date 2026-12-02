"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { LeafPhoto } from "@/components/LeafPhoto";
import { Photo } from "@/components/Photo";
import { N, T } from "@/components/T";
import { Ring } from "@/components/charts";
import { Bar, Button, Card, CardHead, Tag } from "@/components/ui";
import { diagnosis } from "@/data/sample";
import { bn } from "@/lib/bn";

const RING: Record<string, string> = { sun: "#d9921f", clay: "#c5573b", ink: "#8a9285" };

/** Real reference photo for known diseases, illustrated blurry leaf for the "unable to identify" case. */
function Sample({ d, className, thumb = false }: { d: (typeof diagnosis)[number]; className: string; thumb?: boolean }) {
  return d.photo ? (
    <Photo p={d.photo} width={thumb ? 500 : 1280} credit={thumb ? "none" : "corner"} className={className} />
  ) : (
    <LeafPhoto variant="unknown" className={`block ${className}`} />
  );
}

/**
 * UI-only demo: switching between three pre-written sample results.
 * No image is uploaded and no model runs in this Round 1 prototype.
 */
export function CropDoctorDemo() {
  const [idx, setIdx] = useState(0);
  const d = diagnosis[idx];
  const unknown = d.id === "unknown";

  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
      <div className="space-y-4">
        <div className="relative overflow-hidden rounded-[28px] bg-forest-900">
          <Sample d={d} className="aspect-[36/23] w-full" />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            {unknown ? (
              <Tag tone="clay" icon="alert">
                <T bn="ছবি ঝাপসা" en="Blurry photo" />
              </Tag>
            ) : (
              <Tag tone="leaf" icon="check">
                <T bn="ছবির মান ভালো" en="Good photo quality" />
              </Tag>
            )}
            <span className="rounded-lg bg-black/45 px-2 py-0.5 font-bn text-xs font-semibold text-white">
              <T bn="ধানের পাতা শনাক্ত" en="Rice leaf detected" />
            </span>
          </div>
          <div className="absolute bottom-4 left-4 rounded-lg bg-black/45 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/80">
            {unknown ? "Illustration · not a real photo" : "Reference photo · sample result"}
          </div>
        </div>

        <Card className="p-4">
          <div className="mb-3 font-bn text-sm font-semibold text-ink-700">
            <T bn="নমুনা ছবি বেছে নিন" en="Try a sample photo" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {diagnosis.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIdx(i)}
                className={`overflow-hidden rounded-2xl border-2 text-left transition-all ${i === idx ? "border-leaf-500 ring-4 ring-leaf-100" : "border-transparent opacity-75 hover:opacity-100"}`}
              >
                <Sample d={s} thumb className="aspect-[4/3] w-full" />
                <div className="bg-cream-50 px-2 py-1.5 font-bn text-xs font-semibold">
                  <T {...s.sampleLabel} />
                </div>
              </button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Button icon="camera">
              <T bn="ছবি তুলুন" en="Take photo" />
            </Button>
            <Button variant="ghost" icon="upload">
              <T bn="গ্যালারি থেকে" en="From gallery" />
            </Button>
          </div>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-400">Camera & upload go live in the build phase (from 11 Dec)</p>
        </Card>
      </div>

      <div className="space-y-4">
        <Card>
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400">
                {unknown ? <T bn="ফলাফল" en="Result" /> : <T bn="সম্ভাব্য রোগ" en="Suspected disease" />}
              </div>
              <div className="mt-1 font-bn text-3xl font-bold leading-tight">
                <T {...d.name} />
              </div>
              <div className="text-sm italic text-ink-500">
                <T bn={`${d.name.en} · ${d.sci}`} en={`${d.name.bn} · ${d.sci}`} />
              </div>
            </div>
            <div className="text-center">
              <Ring pct={d.confidence} size={84} stroke={9} color={RING[d.tone]} track="#ece5d4" textColor="#14211a" label={{ bn: `${bn(d.confidence)}%`, en: `${d.confidence}%` }} />
              <div className="mt-1 font-bn text-[11px] text-ink-500">
                <T bn="আস্থা" en="Confidence" />
              </div>
            </div>
          </div>
          <div className={`mt-4 rounded-2xl px-4 py-3 font-bn text-sm ${unknown ? "bg-clay-100 text-clay-600" : "bg-sun-100 text-sun-600"}`}>
            {unknown ? (
              <T bn="আস্থা ৬০%-এর কম — অ্যাপ অনুমান করবে না। ছবিটি বিশেষজ্ঞের কাছে পাঠানো হয়েছে।" en="Confidence is below 60% — the app won't guess. The photo has been sent to an expert." />
            ) : (
              <T bn="এটি নিশ্চিত রোগনির্ণয় নয়। আস্থা ৬০%-এর কম হলে অ্যাপ “চিনতে পারিনি” দেখাবে।" en="This is not a confirmed diagnosis. Below 60% confidence the app shows “unable to identify”." />
            )}
          </div>
          <div className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400">
            <T bn="অন্যান্য সম্ভাবনা" en="Other possibilities" />
          </div>
          <div className="mt-2 space-y-2.5">
            {d.others.map((o) => (
              <div key={o.name.en} className="flex items-center gap-3">
                <div className="w-32 shrink-0 font-bn font-semibold">
                  <T {...o.name} />
                </div>
                <Bar pct={o.p * 2.5} color="bg-ink-400/50" className="flex-1" />
                <span className="w-9 text-right font-mono text-xs text-ink-500">
                  <N v={o.p} />%
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHead
            bn="করণীয়"
            en="What to do"
            right={
              <Tag tone="leaf" icon="shield">
                <T bn="বিশেষজ্ঞ পর্যালোচিত" en="Expert-reviewed" />
              </Tag>
            }
          />
          <ol className="space-y-3">
            {d.steps.map((s, i) => (
              <li key={s.en} className="flex gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest-900 font-bn text-xs font-bold text-paddy-300">
                  <N v={i + 1} />
                </span>
                <span className="pt-0.5 font-bn text-[15px] leading-snug">
                  <T {...s} />
                </span>
              </li>
            ))}
          </ol>
        </Card>

        <div className="grid gap-3 sm:grid-cols-2">
          <Button icon="phone">
            <T bn="কৃষি কর্মকর্তাকে পাঠান" en="Send to agri officer" />
          </Button>
          <Button variant="ghost" icon="passport" href="/app/passport/">
            <T bn="পাসপোর্টে সংরক্ষণ" en="Save to passport" />
          </Button>
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-cream-200 bg-cream-50 px-4 py-3 text-xs text-ink-500">
          <Icon name="sparkle" size={16} className="shrink-0 text-leaf-600" />
          Planned model: MobileNetV3 fine-tuned on Bangladeshi rice-leaf images · 6 classes · per-class precision/recall reported after evaluation.
        </div>
      </div>
    </div>
  );
}
