"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { Button, Card, IconTile, Tag } from "@/components/ui";
import { ledger, timeline } from "@/data/sample";
import { T, Tk } from "@/components/T";

const TABS = [
  { id: "timeline", bn: "টাইমলাইন", en: "Timeline" },
  { id: "ledger", bn: "হিসাব খাতা", en: "Ledger" },
  { id: "sharing", bn: "শেয়ার", en: "Sharing" },
] as const;

/** UI-only tabs over sample passport records. Nothing is stored or shared. */
export function PassportTabs() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("timeline");
  return (
    <div>
      <div className="mb-4 inline-flex gap-1 rounded-2xl bg-cream-200 p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-xl px-4 py-2 text-left transition-colors ${tab === t.id ? "bg-cream-50 text-forest-900 shadow-sm" : "text-ink-500 hover:text-ink-900"}`}
          >
            <span className="block font-bn text-sm font-semibold leading-tight"><T bn={t.bn} en={t.en} /></span>
            <span className="block font-bn text-[10px] opacity-70"><T bn={t.en} en={t.bn} /></span>
          </button>
        ))}
      </div>

      {tab === "timeline" && (
        <Card>
          <ol className="relative">
            {timeline.map((t, i) => (
              <li key={t.d.en + t.t.en} className="relative flex gap-4 pb-6 last:pb-0">
                {i < timeline.length - 1 && <span className="absolute left-5 top-11 h-[calc(100%-2.75rem)] w-px bg-cream-300" />}
                <IconTile name={t.icon} tone={t.tone} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bn text-xs text-ink-400"><T {...t.d} /></span>
                    {t.verified ? <Tag tone="leaf" icon="check"><T bn="যাচাইকৃত" en="Verified" /></Tag> : <Tag tone="ink"><T bn="স্ব-ঘোষিত" en="Self-reported" /></Tag>}
                  </div>
                  <div className="font-bn text-base font-semibold"><T {...t.t} /></div>
                  <div className="font-bn text-sm text-ink-700"><T {...t.s} /></div>
                  <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-400">Source: {t.src.en}</div>
                </div>
              </li>
            ))}
          </ol>
        </Card>
      )}

      {tab === "ledger" && (
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <div className="font-bn text-lg font-semibold"><T bn="আমন ২০২৬ · খরচের খাতা" en="Aman 2026 · cost ledger" /></div>
            <Button variant="ghost" icon="plus" className="h-9 px-3">
              <T bn="খরচ যোগ" en="Add cost" />
            </Button>
          </div>
          <div className="divide-y divide-cream-200">
            {ledger.map((l) => (
              <div key={l.d.en + l.item.en} className="flex items-center gap-3 py-3">
                <span className="w-16 shrink-0 font-bn text-xs text-ink-400"><T {...l.d} /></span>
                <div className="min-w-0 flex-1">
                  <div className="truncate font-bn font-semibold"><T {...l.item} /></div>
                  <div className="font-bn text-xs text-ink-500"><T {...l.cat} /></div>
                </div>
                {l.proof ? <Tag tone="leaf" icon="camera"><T bn="রসিদ" en="Receipt" /></Tag> : <Tag tone="ink"><T bn="রসিদ নেই" en="No receipt" /></Tag>}
                <span className="w-20 text-right font-bn font-semibold tabular-nums text-clay-500">−<Tk v={-l.v} /></span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === "sharing" && (
        <div className="space-y-4">
          <Card>
            <div className="flex items-start gap-3">
              <IconTile name="users" tone="leaf" />
              <div className="min-w-0 flex-1">
                <div className="font-bn text-base font-semibold">
                  <T bn="কুড়িগ্রাম কৃষক সমবায়" en="Kurigram Farmers' Cooperative" /> <span className="text-xs font-normal text-ink-400"><T bn="(নমুনা)" en="(sample)" /></span>
                </div>
                <div className="font-bn text-sm text-ink-500"><T bn="আর্থিক সারাংশ দেখতে পারবে · ৩১ ডিসেম্বর পর্যন্ত" en="Can view financial summary · until 31 December" /></div>
              </div>
              <button type="button" className="rounded-xl border border-clay-500/40 px-3 py-1.5 font-bn text-sm font-semibold text-clay-500 hover:bg-clay-100">
                <T bn="প্রত্যাহার" en="Revoke" />
              </button>
            </div>
          </Card>
          <Card className="border-river-500/30 bg-river-100/40">
            <div className="flex items-start gap-3">
              <IconTile name="bell" tone="river" />
              <div>
                <div className="font-bn text-base font-semibold">
                  <T bn="নতুন অনুরোধ: গ্রামীণ উন্নয়ন এনজিও" en="New request: Rural Development NGO" /> <span className="text-xs font-normal text-ink-400"><T bn="(নমুনা)" en="(sample)" /></span>
                </div>
                <div className="font-bn text-sm text-ink-500"><T bn="চায়: খরচ ও আয়ের সারাংশ, ফসলের স্বাস্থ্য · ৩০ দিন" en="Wants: cost & income summary, crop health · 30 days" /></div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button variant="ghost"><T bn="বাতিল" en="Decline" /></Button>
              <Button><T bn="অনুমতি দিন" en="Allow" /></Button>
            </div>
          </Card>
          <div className="flex items-center gap-2 px-1 text-xs text-ink-500">
            <Icon name="lock" size={14} /> <span className="font-bn"><T bn="অংশীদাররা কখনো NID বা ব্যাংকের তথ্য দেখে না — শুধু কৃষক যা অনুমতি দেন।" en="Partners never see NID or bank credentials — only what the farmer approves." /></span>
          </div>
        </div>
      )}
    </div>
  );
}
