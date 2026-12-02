import { PageTitle } from "@/components/PageTitle";
import { T } from "@/components/T";
import { Button, IconTile } from "@/components/ui";
import { MarketTabs } from "./MarketTabs";

export default function MarketPage() {
  return (
    <>
      <PageTitle bn="কৃষি বাজার" en="Marketplace · buy & sell direct" right={<Button icon="plus"><T bn="বিজ্ঞাপন দিন" en="Post a listing" /></Button>} />
      <div className="mb-5 flex flex-wrap items-center gap-4 rounded-[24px] bg-forest-900 px-5 py-4 text-cream-50">
        <IconTile name="taka" tone="paddy" size={44} />
        <div className="min-w-0 flex-1">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-paddy-300"><T bn="আজকের দাম নির্দেশিকা · কুড়িগ্রাম (নমুনা)" en="Today&apos;s price guide · Kurigram (sample)" /></div>
          <div className="font-bn text-lg font-semibold">
            <T
              bn={<>মোটা আমন ধান ৳১,২৫০–১,৩৫০ <span className="text-sm font-normal text-cream-200/70">/মণ</span></>}
              en={<>Coarse Aman paddy ৳1,250–1,350 <span className="text-sm font-normal text-cream-200/70">/maund</span></>}
            />
          </div>
        </div>
        <span className="rounded-lg bg-paddy-400 px-2.5 py-1 font-bn text-xs font-bold text-forest-900"><T bn="▲ ৳৫০ এই সপ্তাহে" en="▲ ৳50 this week" /></span>
      </div>
      <MarketTabs />
      <p className="mt-6 text-center font-bn text-xs text-ink-400"><T bn="MVP: টাকা লেনদেন প্ল্যাটফর্মের বাইরে (নগদ / bKash) · সব বিজ্ঞাপন ও ব্যক্তি কাল্পনিক" en="MVP: payment happens off-platform (cash / bKash) · all listings and people are simulated" /></p>
    </>
  );
}
