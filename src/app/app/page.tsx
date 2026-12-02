import { FieldMosaic } from "@/components/FieldMosaic";
import { Icon, type IconName } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { N, T, Tk } from "@/components/T";
import { Sparkline } from "@/components/charts";
import { Card, CardHead, DemoBadge, IconTile, Stat, Tag, type Tone } from "@/components/ui";
import { farmer, field, news } from "@/data/sample";

const services: { href: string; icon: IconName; tone: Tone; bn: string; en: string }[] = [
  { href: "/app/crop-doctor/", icon: "leaf", tone: "leaf", bn: "ফসলের ডাক্তার", en: "Crop Doctor" },
  { href: "/app/satellite/", icon: "sat", tone: "river", bn: "স্যাটেলাইট", en: "Satellite" },
  { href: "/app/planner/", icon: "planner", tone: "sun", bn: "ফসল পরিকল্পনা", en: "Crop Planner" },
  { href: "/app/market/", icon: "store", tone: "plum", bn: "কৃষি বাজার", en: "Marketplace" },
  { href: "/app/news/", icon: "news", tone: "clay", bn: "কৃষি সংবাদ", en: "Agri News" },
  { href: "/app/passport/", icon: "passport", tone: "paddy", bn: "পাসপোর্ট", en: "Passport" },
];

const prices = [
  { c: { bn: "মোটা আমন ধান", en: "Coarse Aman paddy" }, p: "1,250–1,350", u: { bn: "মণ", en: "maund" }, ch: "▲ 50", up: true },
  { c: { bn: "সরু ধান (চিকন)", en: "Fine rice" }, p: "1,600–1,750", u: { bn: "মণ", en: "maund" }, ch: "▲ 20", up: true },
  { c: { bn: "আলু (নতুন)", en: "Potato (new)" }, p: "38–45", u: { bn: "কেজি", en: "kg" }, ch: "▼ 5", up: false },
  { c: { bn: "ফুলকপি", en: "Cauliflower" }, p: "22–30", u: { bn: "পিস", en: "pc" }, ch: "—", up: null },
];

export default function Dashboard() {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-leaf-600">
            <T bn="ড্যাশবোর্ড · ২ ডিসেম্বর ২০২৬" en="Dashboard · 2 Dec 2026" />
          </div>
          <h1 className="mt-1 font-bn text-3xl font-bold tracking-tight text-forest-900 sm:text-4xl">
            <T bn={<>শুভ সকাল, {farmer.short.bn} 👋</>} en={<>Good morning, {farmer.short.en} 👋</>} />
          </h1>
          <div className="mt-3">
            <DemoBadge />
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-cream-200 bg-cream-50 px-4 py-2.5">
          <Icon name="sun" size={22} className="text-sun-500" />
          <div>
            <div className="font-display text-xl font-semibold leading-none">
              <N v="24" />°
            </div>
            <div className="font-bn text-xs text-ink-500">
              <T bn="কুড়িগ্রাম · রোদ, পরে মেঘ" en="Kurigram · sunny, cloud later" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
        {/* Field hero card */}
        <a href="/app/satellite/" className="group relative overflow-hidden rounded-[28px] bg-forest-900 text-cream-50">
          <FieldMosaic width={720} height={380} cols={8} rows={5} seed={11} farm={[5, 2]} id="dash" className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.03]" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-950/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-forest-950/40" />
          <div className="relative flex h-full min-h-[300px] flex-col justify-between p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-paddy-300">
                  <T bn="আমার মাঠ" en="My field" />
                </div>
                <div className="mt-1 font-bn text-3xl font-bold">
                  <T {...field.name} />
                </div>
                <div className="font-bn text-sm text-cream-200/85">
                  <T
                    bn={`${field.crop.bn} · ২.৫ বিঘা · রোপণের ১০৫ দিন`}
                    en={`${field.crop.en} · ${field.bigha} bigha · day ${field.dayOfSeason} after planting`}
                  />
                </div>
              </div>
              <Tag tone="paddy" icon="calendar">
                <T bn="ফসল কাটা ~১২ দিনে" en={`Harvest in ~${field.harvestInDays} days`} />
              </Tag>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="font-bn text-xs text-cream-200/70">
                  <T bn="মাঠের স্বাস্থ্য (NDVI)" en="Field health (NDVI)" />
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-6xl font-semibold tracking-tight">{field.ndvi}</span>
                  <span className="font-bn text-sm text-sun-500">
                    <T bn="▼ ০.০৫ স্বাভাবিকের নিচে" en="▼ 0.05 below usual" />
                  </span>
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-cream-200/60">Sentinel-2 · 28 Nov · 86% clear</div>
              </div>
              <Sparkline values={[0.35, 0.6, 0.75, 0.78, 0.72, 0.61]} width={150} height={48} />
            </div>
          </div>
        </a>

        {/* Alerts */}
        <div className="flex flex-col gap-4">
          <Card className="border-sun-500/30 bg-sun-100/50">
            <div className="flex gap-3">
              <IconTile name="cloud" tone="sun" />
              <div className="min-w-0">
                <div className="font-bn text-base font-semibold">
                  <T bn="আগামী ২ দিন বৃষ্টির সম্ভাবনা" en="Rain likely for the next 2 days" />
                </div>
                <div className="font-bn text-sm text-ink-700">
                  <T bn="ইউরিয়া প্রয়োগ ৩ দিন পিছিয়ে দিন" en="Delay urea application by 3 days" />
                </div>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-400">Why: 38 mm forecast · Open-Meteo · 06:00</div>
              </div>
            </div>
          </Card>
          <a href="/app/crop-doctor/" className="block">
            <Card className="border-clay-500/25 bg-clay-100/50 transition-colors hover:bg-clay-100">
              <div className="flex gap-3">
                <IconTile name="alert" tone="clay" />
                <div className="min-w-0 flex-1">
                  <div className="font-bn text-base font-semibold">
                    <T bn="উত্তর-পূর্ব কোণে ফসলে চাপ" en="Crop stress in the north-east corner" />
                  </div>
                  <div className="font-bn text-sm text-ink-700">
                    <T bn="সেখানে গিয়ে পাতার ছবি তুলুন" en="Walk there and photograph a leaf" />
                  </div>
                  <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-400">Stress signal — not a diagnosis</div>
                </div>
                <Icon name="chev" size={18} className="mt-3 text-ink-400" />
              </div>
            </Card>
          </a>
          <Card className="flex-1">
            <div className="flex items-center justify-between">
              <div className="font-bn font-semibold">
                <T bn="এই মৌসুমের হিসাব" en="This season so far" />
              </div>
              <a href="/app/passport/" className="inline-flex items-center gap-1 font-bn text-xs font-semibold text-leaf-600">
                <T bn="বিস্তারিত" en="Details" /> <Icon name="chev" size={13} />
              </a>
            </div>
            <div className="mt-4 flex gap-3">
              <Stat value={<Tk v={21400} />} label={<T bn="মোট খরচ" en="Total cost" />} tone="clay" />
              <Stat value={<Tk v={52000} />} label={<T bn="প্রত্যাশিত বিক্রি" en="Expected sales" />} tone="leaf" />
              <Stat value={<><N v={78} />%</>} label={<T bn="রেকর্ড সম্পূর্ণ" en="Record complete" />} />
            </div>
          </Card>
        </div>
      </div>

      {/* Services */}
      <div>
        <div className="mb-3 flex items-baseline gap-2">
          <h2 className="font-bn text-xl font-bold">
            <T bn="সেবাসমূহ" en="Services" />
          </h2>
          <span className="font-bn text-sm text-ink-500">
            <T bn="Services" en="সেবাসমূহ" />
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
          {services.map((s) => (
            <a key={s.href} href={s.href} className="group flex flex-col items-center gap-2 rounded-3xl border border-cream-200 bg-cream-50 px-2 py-5 text-center transition-all hover:-translate-y-0.5 hover:border-leaf-200 hover:bg-white">
              <IconTile name={s.icon} tone={s.tone} size={48} />
              <span className="font-bn text-sm font-semibold leading-tight">
                <T bn={s.bn} en={s.en} />
              </span>
              <span className="-mt-1.5 font-bn text-[11px] text-ink-400">
                <T bn={s.en} en={s.bn} />
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHead bn="আজকের বাজারদর" en="Today's market prices" right={<IconTile name="taka" tone="sun" size={38} />} />
          <div className="divide-y divide-cream-200">
            {prices.map((r) => (
              <div key={r.c.en} className="flex items-center justify-between py-2.5">
                <span className="font-bn font-medium">
                  <T {...r.c} />
                </span>
                <span className="flex items-center gap-3">
                  <span className="font-bn text-sm">
                    ৳<N v={r.p} />
                    <span className="text-ink-400">
                      /<T {...r.u} />
                    </span>
                  </span>
                  <span className={`w-12 text-right font-bn text-xs font-semibold ${r.up === true ? "text-leaf-600" : r.up === false ? "text-clay-500" : "text-ink-400"}`}>
                    <N v={r.ch} />
                  </span>
                </span>
              </div>
            ))}
          </div>
          <div className="mt-2 font-bn text-[11px] text-ink-400">
            <T bn="কুড়িগ্রাম · নমুনা দাম" en="Kurigram · sample prices" />
          </div>
        </Card>
        <Card>
          <CardHead
            bn="আপনার জন্য খবর"
            en="News for you"
            right={
              <a href="/app/news/" className="font-bn text-xs font-semibold text-leaf-600">
                <T bn="সব দেখুন" en="See all" />
              </a>
            }
          />
          <div className="space-y-3">
            {news.slice(0, 3).map((n) => (
              <a key={n.h.en} href="/app/news/" className="flex gap-3 rounded-2xl p-2 transition-colors hover:bg-cream-100">
                {n.photo ? <Photo p={n.photo} width={330} credit="none" className="h-12 w-12 shrink-0 rounded-xl" /> : <IconTile name={n.icon} tone={n.tone} size={48} />}
                <div className="min-w-0">
                  <div className="font-bn text-sm font-semibold leading-snug">
                    <T {...n.h} />
                  </div>
                  <div className="font-bn text-xs text-ink-400">
                    <T bn={`${n.tag.bn} · ${n.t.bn}`} en={`${n.tag.en} · ${n.t.en}`} />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
