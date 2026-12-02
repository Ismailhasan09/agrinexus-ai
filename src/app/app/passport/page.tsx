import { Ring } from "@/components/charts";
import { PageTitle } from "@/components/PageTitle";
import { Bar, Button, Card, Stat, Tag } from "@/components/ui";
import { farmer, field } from "@/data/sample";
import { N, T, Tk } from "@/components/T";
import { PassportTabs } from "./PassportTabs";

export default function PassportPage() {
  return (
    <>
      <PageTitle bn="ডিজিটাল ফার্ম পাসপোর্ট" en="Digital Farm Passport" right={<Button icon="download"><T bn="PDF রিপোর্ট" en="PDF report" /></Button>} />
      <div className="grid gap-5 lg:grid-cols-[1fr_1.5fr]">
        <div className="space-y-5">
          <div className="relative overflow-hidden rounded-[28px] bg-forest-900 p-6 text-cream-50">
            <div className="grain absolute inset-0 opacity-50" />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-paddy-300"><T bn="কৃষক" en="Farmer" /></div>
                <div className="mt-1 font-bn text-3xl font-bold"><T {...farmer.name} /></div>
                <div className="font-bn text-sm text-cream-200/80">
                  <T bn={`${field.name.bn} · ২.৫ বিঘা · ${farmer.district.bn}`} en={`${field.name.en} · ${field.bigha} bigha · ${farmer.district.en}`} />
                </div>
              </div>
              <div className="text-center">
                <Ring pct={78} size={86} stroke={9} label={{ bn: "৭৮%", en: "78%" }} />
                <div className="mt-1 font-bn text-[11px] text-cream-200/70"><T bn="রেকর্ড সম্পূর্ণ" en="Record complete" /></div>
              </div>
            </div>
            <div className="relative mt-8 flex items-end justify-between">
              <div className="font-mono text-xs tracking-[0.2em] text-cream-200/70">{farmer.id}</div>
              <svg width="64" height="64" viewBox="0 0 8 8" className="rounded-lg bg-cream-50 p-1.5" aria-label="Sample QR">
                {[
                  "11101011",
                  "10101001",
                  "11100111",
                  "00011010",
                  "10110101",
                  "01011100",
                  "11010011",
                  "10111011",
                ].flatMap((row, y) => row.split("").map((c, x) => (c === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#0c2416" /> : null)))}
              </svg>
            </div>
          </div>

          <Card>
            <div className="font-bn text-lg font-semibold"><T bn="আমন ২০২৬ মৌসুমের হিসাব" en="Aman 2026 season summary" /></div>
            <div className="font-bn text-xs text-ink-500"><T bn="আর্থিক প্রস্তুতি — ক্রেডিট স্কোর নয়" en="Financial readiness — not a credit score" /></div>
            <div className="mt-4 flex gap-4">
              <Stat value={<Tk v={21400} />} label={<T bn="রেকর্ডকৃত খরচ" en="Recorded costs" />} tone="clay" />
              <Stat
                value={<Tk v={52000} />}
                label={
                  <>
                    <T bn="প্রত্যাশিত বিক্রি" en="Expected sales" /> <Tag tone="ink" className="ml-1 !px-1.5"><T bn="অনুমান" en="Estimate" /></Tag>
                  </>
                }
                tone="leaf"
              />
            </div>
            <div className="mt-5 flex items-center justify-between font-bn text-sm">
              <span><T bn="রসিদসহ যাচাইকৃত খরচ" en="Costs verified with receipts" /></span>
              <b><N v="6 / 9" /></b>
            </div>
            <Bar pct={67} className="mt-2" />
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                { k: { bn: "খরচ", en: "Costs" }, v: 9 },
                { k: { bn: "পর্যবেক্ষণ", en: "Observations" }, v: 7 },
                { k: { bn: "রোগ পরীক্ষা", en: "Disease checks" }, v: 2 },
              ].map(({ k, v }) => (
                <div key={k.en} className="rounded-2xl bg-cream-100 py-2.5">
                  <div className="font-bn text-lg font-bold"><N v={v} /></div>
                  <div className="font-bn text-xs text-ink-500"><T {...k} /></div>
                </div>
              ))}
            </div>
          </Card>
          <p className="px-1 font-bn text-xs leading-relaxed text-ink-400"><T bn="এটি ঋণ অনুমোদন বা ক্রেডিট স্কোর নয়। ঋণের সিদ্ধান্ত ঋণদাতা নিজে নেবেন।" en="This is not a loan approval or credit score. Lending decisions stay with the lender." /></p>
        </div>
        <PassportTabs />
      </div>
    </>
  );
}
