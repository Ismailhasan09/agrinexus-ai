import { FieldMosaic } from "@/components/FieldMosaic";
import { Icon, type IconName } from "@/components/Icon";
import { LangToggle } from "@/components/LangToggle";
import { Logo } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { T, type Str } from "@/components/T";
import { Kicker, Tag, type Tone } from "@/components/ui";
import { BarChart, LineChart, Ring } from "@/components/charts";
import { photos } from "@/data/photos";
import { plan, ndviTrend } from "@/data/sample";

const journey: { n: string; icon: IconName; title: Str; body: Str }[] = [
  {
    n: "01",
    icon: "sat",
    title: { bn: "স্যাটেলাইট সতর্ক করে", en: "Satellite flags stress" },
    body: {
      bn: "Sentinel-2 NDVI দেখায় মাঠের কোন অংশ স্বাভাবিকের চেয়ে দুর্বল — এটি সংকেত, রোগনির্ণয় নয়।",
      en: "Sentinel-2 NDVI shows where the field is weaker than its usual pattern — a signal, not a diagnosis.",
    },
  },
  {
    n: "02",
    icon: "camera",
    title: { bn: "পাতার ছবিতে রোগ নির্ণয়", en: "Leaf photo diagnosis" },
    body: {
      bn: "কৃষক সেখানে পাতার ছবি তোলেন। আমাদের নিজস্ব মডেল রোগের নাম, আস্থার মাত্রা ও বিশেষজ্ঞ-পর্যালোচিত করণীয় জানায়।",
      en: "The farmer photographs a leaf there. Our own rice-disease model returns a class, a confidence score and expert-reviewed next steps.",
    },
  },
  {
    n: "03",
    icon: "planner",
    title: { bn: "পানি ও টাকার হিসাব", en: "Plan water & money" },
    body: {
      bn: "ফসল পরিকল্পনা পুরো মৌসুমের সেচ (FAO-56) আর মাসভিত্তিক টাকার প্রয়োজন হিসাব করে।",
      en: "Crop Planner estimates season irrigation (FAO-56) and a month-by-month cash plan for the whole field.",
    },
  },
  {
    n: "04",
    icon: "passport",
    title: { bn: "নিজের খামার রেকর্ড", en: "A record they own" },
    body: {
      bn: "সব তথ্য জমা হয় ডিজিটাল ফার্ম পাসপোর্টে — তারিখ ও উৎসসহ, আর কৃষকের অনুমতি ছাড়া কেউ দেখতে পায় না।",
      en: "Everything lands in the Digital Farm Passport — sourced, dated, and shareable with an NGO only with consent.",
    },
  },
  {
    n: "05",
    icon: "store",
    title: { bn: "সরাসরি বিক্রি", en: "Sell direct" },
    body: {
      bn: "পাসপোর্ট-যাচাইকৃত বিজ্ঞাপন সরাসরি ক্রেতার কাছে পৌঁছায়, পাশে থাকে আজকের বাজারদর।",
      en: "Passport-verified listings reach buyers without layers of middlemen, with today's market price shown beside every offer.",
    },
  },
];

const features: { icon: IconName; tone: Tone; title: Str; body: Str; href: string }[] = [
  {
    icon: "leaf",
    tone: "leaf",
    title: { bn: "ফসলের ডাক্তার", en: "Crop Doctor" },
    body: { bn: "বাংলাদেশের ধানপাতার ছবিতে প্রশিক্ষিত MobileNetV3। ছয়টি শ্রেণি; নিশ্চিত না হলে সৎভাবে “চিনতে পারিনি”।", en: "MobileNetV3 trained on Bangladeshi rice-leaf images. Six classes, honest “unable to identify” when unsure." },
    href: "/app/crop-doctor/",
  },
  {
    icon: "sat",
    tone: "river",
    title: { bn: "স্যাটেলাইট পর্যবেক্ষণ", en: "Satellite field health" },
    body: { bn: "প্রতিটি মাঠের মেঘমুক্ত NDVI, তারিখ ও মানসহ, আর স্বাভাবিক মৌসুমের সাথে তুলনা।", en: "Cloud-masked NDVI per field, dated and quality-scored, with a season-vs-usual trend." },
    href: "/app/satellite/",
  },
  {
    icon: "planner",
    tone: "sun",
    title: { bn: "ফসল পরিকল্পনা", en: "Crop Planner" },
    body: { bn: "ফসল ও মৌসুম বাছুন — সাপ্তাহিক সেচ, পাম্পের ঘণ্টা, মোট খরচ আর কোন মাসে বেশি টাকা লাগবে দেখুন।", en: "Pick a crop and season — see weekly irrigation, pump hours, full cost and peak cash month." },
    href: "/app/planner/",
  },
  {
    icon: "passport",
    tone: "paddy",
    title: { bn: "ডিজিটাল ফার্ম পাসপোর্ট", en: "Digital Farm Passport" },
    body: { bn: "খরচের খাতা ও পর্যবেক্ষণ — যাচাইকৃত বনাম স্ব-ঘোষিত চিহ্নসহ। ঋণদাতার জন্য অনুমতিনির্ভর PDF।", en: "Ledger + observations with verified vs self-reported labels. Consent-controlled PDF for lenders." },
    href: "/app/passport/",
  },
  {
    icon: "store",
    tone: "plum",
    title: { bn: "সরাসরি কৃষি বাজার", en: "Direct marketplace" },
    body: { bn: "ক্রেতা ও বিক্রেতার আলাদা অ্যাকাউন্ট, বাজারদর নির্দেশিকা আর পাসপোর্ট থেকে আস্থার ব্যাজ।", en: "Separate buyer and seller accounts, price guide from market data, trust badges from the passport." },
    href: "/app/market/",
  },
  {
    icon: "news",
    tone: "clay",
    title: { bn: "আপনার কৃষি সংবাদ", en: "Personalised agri news" },
    body: { bn: "ফসল ও জেলা অনুযায়ী বাছাই করা খবর, ছোট বাংলা AI সারাংশ — সবসময় মূল উৎসের লিংকসহ।", en: "Headlines tagged by crop and district with short Bangla AI summaries — always linking to the source." },
    href: "/app/news/",
  },
];

const stack = ["Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "Supabase · PostgreSQL", "PyTorch · MobileNetV3", "Sentinel Hub (CDSE)", "Open-Meteo", "NASA POWER", "Leaflet"];

const build: { d: Str; t: Str }[] = [
  { d: { bn: "১১ ডিসে", en: "Dec 11" }, t: { bn: "ব্যাকএন্ড, লগইন ও স্টোরেজ", en: "Backend, auth & storage" } },
  { d: { bn: "১২–১৩", en: "12–13" }, t: { bn: "খামার প্রোফাইল, সীমানা, খাতা · মডেল প্রশিক্ষণ", en: "Farm profile, boundary, ledger · train classifier" } },
  { d: { bn: "১৪–১৫", en: "14–15" }, t: { bn: "মডেল মূল্যায়ন · আবহাওয়া সতর্কতা · ফসল পরিকল্পনা", en: "Evaluate model · weather alerts · Crop Planner" } },
  { d: { bn: "১৬–১৭", en: "16–17" }, t: { bn: "স্যাটেলাইট ছবি, NDVI, সময়ভিত্তিক প্রবণতা", en: "Satellite true colour, NDVI, time series" } },
  { d: { bn: "১৮", en: "18" }, t: { bn: "পাসপোর্ট PDF, অনুমতি ও ভূমিকা · কৃষি বাজার", en: "Passport PDF, consent & roles · marketplace" } },
  { d: { bn: "১৯–২০", en: "19–20" }, t: { bn: "পূর্ণাঙ্গ পরীক্ষা, সংবাদ ফিড, ডিপ্লয়", en: "End-to-end tests, news feed, deploy" } },
];

const navLinks: { href: string; t: Str }[] = [
  { href: "#journey", t: { bn: "কীভাবে কাজ করে", en: "How it works" } },
  { href: "#features", t: { bn: "ফিচার", en: "Features" } },
  { href: "#impact", t: { bn: "প্রভাব", en: "Impact" } },
  { href: "#business", t: { bn: "ব্যবসা", en: "Business" } },
];

export default function Landing() {
  return (
    <div className="bg-cream-100">
      {/* ─────────────── NAV ─────────────── */}
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-white/10 bg-forest-900/80 px-3 py-2.5 backdrop-blur-xl sm:px-4">
          <a href="#top" aria-label="AgriNexus AI home">
            <span className="sm:hidden">
              <Logo dark compact />
            </span>
            <span className="hidden sm:inline">
              <Logo dark />
            </span>
          </a>
          <div className="hidden items-center gap-6 font-bn text-sm text-cream-200 lg:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-paddy-300">
                <T {...l.t} />
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <LangToggle dark />
            <a href="/app/" className="inline-flex h-10 items-center gap-2 rounded-xl bg-paddy-400 px-3 font-bn text-sm font-semibold text-forest-900 transition-colors hover:bg-paddy-300 sm:px-4">
              <span className="hidden sm:inline">
                <T bn="ডেমো খুলুন" en="Open demo" />
              </span>
              <Icon name="arrow" size={16} />
            </a>
          </div>
        </nav>
      </header>

      {/* ─────────────── HERO ─────────────── */}
      <section id="top" className="relative overflow-hidden bg-forest-950 pt-28 text-cream-50">
        <div className="grain absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
          <div>
            <Kicker dark>Aethermind 2026 · Agritech · SDG 2.3</Kicker>
            <h1 className="mt-6 font-display text-[44px] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[66px]">
              <T
                bn={
                  <span className="block leading-[1.2]">
                    পাতার একটি ছবি থেকে <span className="text-paddy-400">ঋণযোগ্য</span> খামার রেকর্ড।
                  </span>
                }
                en={
                  <>
                    From a leaf photo to a <span className="text-paddy-400">loan-ready</span> farm record.
                  </>
                }
              />
            </h1>
            <p className="mt-5 font-bn text-xl text-paddy-200/90">
              <T bn="From a leaf photo to a loan-ready farm record." en="পাতার ছবি থেকে ঋণযোগ্য খামার রেকর্ড — বাংলায়।" />
            </p>
            <p className="mt-5 max-w-xl font-bn text-base leading-relaxed text-cream-200/80">
              <T
                bn="AgriNexus AI ক্ষুদ্র ধানচাষিদের জন্য বাংলায় তৈরি একটি প্ল্যাটফর্ম। ফসলের রোগ পরীক্ষা, স্যাটেলাইটে মাঠের স্বাস্থ্য, মৌসুমের পরিকল্পনা আর সরাসরি বাজার — সব একসাথে কৃষকের নিজের ডিজিটাল ফার্ম পাসপোর্টে।"
                en="AgriNexus AI is a Bangla-first platform for smallholder rice farmers. It joins crop-disease checks, satellite field health, season planning and a direct marketplace into one farmer-owned Digital Farm Passport."
              />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/app/" className="inline-flex h-12 items-center gap-2 rounded-2xl bg-paddy-400 px-6 font-bn font-semibold text-forest-900 transition-colors hover:bg-paddy-300">
                <T bn="প্রোটোটাইপ দেখুন" en="Explore the prototype" /> <Icon name="arrow" size={18} />
              </a>
              <a href="#journey" className="inline-flex h-12 items-center gap-2 rounded-2xl border border-white/15 px-6 font-bn font-semibold text-cream-50 transition-colors hover:bg-white/5">
                <T bn="কৃষকের যাত্রা দেখুন" en="See the farmer journey" />
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-[0.16em] text-cream-200/60">
              <span>
                ● <T bn="বাংলায় প্রথম" en="Bangla-first UI" />
              </span>
              <span>
                ● <T bn="নিজস্ব AI মডেল" en="Own AI model" />
              </span>
              <span>
                ● <T bn="অনুমতিভিত্তিক তথ্য" en="Consent by design" />
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]">
              <FieldMosaic width={600} height={520} seed={11} farm={[4, 3]} id="hero" label={{ bn: "উত্তর মাঠ", en: "North field" }} className="block h-[420px] w-full sm:h-[520px]" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-forest-950/90 to-transparent px-4 pb-3 pt-10 font-mono text-[10px] uppercase tracking-[0.14em] text-cream-200/80">
                <span>Simulated NDVI · 10 m pixels</span>
                <span>28 Nov 2026 · 86% clear</span>
              </div>
            </div>
            {/* floating data callouts */}
            <div className="absolute -left-3 top-8 animate-float rounded-2xl border border-white/10 bg-forest-900/85 p-3 backdrop-blur-md sm:-left-8">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-paddy-300">
                <T bn="মাঠের স্বাস্থ্য" en="Field health" />
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-3xl font-semibold">0.61</span>
                <span className="font-bn text-xs text-sun-500">
                  <T bn="▼ ০.০৫ স্বাভাবিকের নিচে" en="▼ 0.05 vs usual" />
                </span>
              </div>
            </div>
            <div className="absolute -right-2 top-1/3 animate-float rounded-2xl bg-cream-50 p-2.5 text-ink-900 shadow-2xl [animation-delay:1.2s] sm:-right-6">
              <div className="flex items-center gap-3">
                <Photo p={photos.brownSpot} width={330} credit="none" className="h-12 w-12 rounded-xl" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-500">
                    <T bn="ফসলের ডাক্তার" en="Crop Doctor" />
                  </div>
                  <div className="font-bn text-base font-semibold">
                    <T bn="বাদামি দাগ রোগ" en="Brown spot" />
                  </div>
                </div>
                <Ring pct={87} size={44} stroke={5} color="#d9921f" track="#ece5d4" textColor="#14211a" />
              </div>
            </div>
            <div className="absolute -bottom-5 left-6 animate-float rounded-2xl border border-white/10 bg-forest-900/90 px-4 py-3 backdrop-blur-md [animation-delay:2.4s]">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-paddy-300">
                <T bn="মৌসুম পরিকল্পনা · বোরো" en="Season plan · Boro" />
              </div>
              <div className="mt-0.5 font-bn text-sm">
                <T
                  bn={
                    <>
                      পানি ≈ <b className="font-display text-lg">১,১০০</b> মিমি · খরচ ≈ <b className="font-display text-lg">৳৩৮k</b>
                    </>
                  }
                  en={
                    <>
                      Water ≈ <b className="font-display text-lg">1,100</b> mm · Cost ≈ <b className="font-display text-lg">৳38k</b>
                    </>
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────── PROBLEM STRIP ─────────────── */}
      <section className="border-b border-cream-200 bg-cream-50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-5 py-10 lg:grid-cols-4">
          {[
            { v: { bn: "~½", en: "~½" }, l: { bn: "বাংলাদেশের মানুষ কৃষিকাজে যুক্ত", en: "of Bangladesh's people work in farming" }, s: "Rulebook §2.1" },
            { v: { bn: "~৮০%", en: "~80%" }, l: { bn: "ক্ষুদ্র কৃষক নিয়মিত ব্যাংক ঋণের বাইরে", en: "are small farmers shut out of regular bank loans" }, s: "Rulebook §2.1" },
            { v: { bn: "১০ মি", en: "10 m" }, l: { bn: "Sentinel-2 রেজোলিউশন, প্রায় প্রতি ৫ দিনে নতুন ছবি", en: "Sentinel-2 resolution, revisiting about every 5 days" }, s: "Copernicus" },
            { v: { bn: "৬", en: "6" }, l: { bn: "ধানপাতার শ্রেণি চিনতে আমাদের মডেল তৈরি হচ্ছে", en: "rice-leaf classes our model is designed to recognise" }, s: "RiceLeafDiseaseBD" },
          ].map((s) => (
            <div key={s.s + s.v.en} className="border-l border-cream-300 pl-5">
              <div className="font-display text-4xl font-semibold tracking-tight text-forest-800">
                <T {...s.v} />
              </div>
              <div className="mt-1 max-w-[220px] font-bn text-sm leading-snug text-ink-700">
                <T {...s.l} />
              </div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400">{s.s}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────── WHO WE BUILD FOR (real photos) ─────────────── */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <div>
            <Kicker>
              <T bn="আমরা কাদের জন্য বানাচ্ছি" en="Who we build for" />
            </Kicker>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              <T bn="উত্তরবঙ্গের ক্ষুদ্র ধানচাষি।" en="Smallholder rice farmers in northern Bangladesh." />
            </h2>
          </div>
          <p className="font-bn text-lg leading-relaxed text-ink-700">
            <T
              bn="কুড়িগ্রামের মতো জেলায় বেশিরভাগ কৃষক ২–৩ বিঘা জমি চাষ করেন। রোগ ধরা পড়ে দেরিতে, খরচের হিসাব থাকে মাথায়, আর ধান বিক্রি হয় কয়েক হাত ঘুরে। আমরা সেই মৌসুমটাকেই সহজ করতে চাই।"
              en="In districts like Kurigram most farmers work 2–3 bigha. Disease is spotted late, costs live in memory, and paddy is sold through several middlemen. We want to make that one season easier."
            />
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:grid-rows-2">
          <figure className="col-span-2 lg:row-span-2">
            <Photo p={photos.transplanting} className="h-72 rounded-3xl sm:h-full sm:min-h-[420px]" />
            <figcaption className="mt-2 font-bn text-sm text-ink-500">
              <T bn="রোপণ · ডিসেম্বর–জানুয়ারি" en="Transplanting · Dec–Jan" />
            </figcaption>
          </figure>
          <figure className="col-span-2 lg:col-span-2">
            <Photo p={photos.harvest} className="h-56 rounded-3xl" />
            <figcaption className="mt-2 font-bn text-sm text-ink-500">
              <T bn="ধান কাটা · জলাভূমির পাশে" en="Harvest · beside the wetland" />
            </figcaption>
          </figure>
          <figure>
            <Photo p={photos.bales} className="h-56 rounded-3xl" />
            <figcaption className="mt-2 font-bn text-sm text-ink-500">
              <T bn="ঘরে তোলা" en="Bringing it home" />
            </figcaption>
          </figure>
          <figure>
            <Photo p={photos.potato} className="h-56 rounded-3xl" />
            <figcaption className="mt-2 font-bn text-sm text-ink-500">
              <T bn="শীতের ফসল · আলু" en="Winter crop · potato" />
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ─────────────── JOURNEY ─────────────── */}
      <section id="journey" className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <Kicker>
              <T bn="সাতটি অ্যাপ নয়, একটি যাত্রা" en="One journey, not seven apps" />
            </Kicker>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              <T bn="প্রতিটি টুল একই খামার রেকর্ডে যুক্ত।" en="Every tool feeds the same farm record." />
            </h2>
          </div>
          <p className="font-bn text-lg leading-relaxed text-ink-700">
            <T
              bn="কৃষকের আরেকটা বিচ্ছিন্ন অ্যাপ দরকার নেই। মহাকাশ থেকে, পাতা থেকে, রসিদ থেকে — প্রতিটি তথ্য তারিখ ও উৎসসহ জমা হয় এবং পুরো মৌসুমে আস্থা তৈরি করে।"
              en="Farmers don't need another disconnected app. Each observation — from space, from a leaf, from a receipt — becomes a dated, sourced entry that builds trust over a season."
            />
          </p>
        </div>
        <ol className="mt-14 grid gap-4 md:grid-cols-5">
          {journey.map((j, i) => (
            <li key={j.n} className="group relative rounded-3xl border border-cream-200 bg-cream-50 p-5 transition-colors hover:border-leaf-200 hover:bg-white">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-ink-400">{j.n}</span>
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-forest-900 text-paddy-400">
                  <Icon name={j.icon} size={20} />
                </span>
              </div>
              <div className="mt-8 font-display text-lg font-semibold leading-tight">
                <T {...j.title} />
              </div>
              <div className="font-bn text-sm text-leaf-600">
                <T bn={j.title.en} en={j.title.bn} />
              </div>
              <p className="mt-3 font-bn text-sm leading-relaxed text-ink-500">
                <T {...j.body} />
              </p>
              {i < journey.length - 1 && (
                <span className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-paddy-400 text-forest-900 md:grid">
                  <Icon name="chev" size={14} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* ─────────────── FEATURES (BENTO) ─────────────── */}
      <section id="features" className="bg-forest-900 py-24 text-cream-50">
        <div className="mx-auto max-w-6xl px-5">
          <Kicker dark>
            <T bn="ফিচার" en="Features" />
          </Kicker>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            <T
              bn={
                <>
                  ধানের মৌসুম ঘিরে তৈরি, <span className="text-paddy-400">শুধু ড্যাশবোর্ড নয়।</span>
                </>
              }
              en={
                <>
                  Built around the rice season, <span className="text-paddy-400">not a dashboard.</span>
                </>
              }
            />
          </h2>

          <div className="mt-12 grid gap-4 lg:grid-cols-6">
            {/* Big satellite tile */}
            <a href="/app/satellite/" className="group relative overflow-hidden rounded-3xl border border-white/10 bg-forest-800 lg:col-span-4 lg:row-span-2">
              <FieldMosaic width={720} height={460} seed={23} farm={[5, 3]} cols={10} rows={8} id="bento" className="block h-72 w-full opacity-90 transition-opacity group-hover:opacity-100 lg:h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <Tag tone="paddy" icon="sat">
                  Sentinel-2 · NDVI
                </Tag>
                <div className="mt-3 font-display text-2xl font-semibold">
                  <T bn="প্রতি সপ্তাহে মহাকাশ থেকে প্রতিটি মাঠ।" en="See every field from space — weekly." />
                </div>
                <p className="mt-1 max-w-md font-bn text-sm text-cream-200/80">
                  <T
                    bn="মেঘ বাদ দিয়ে মাঠভিত্তিক ফসলের স্বাস্থ্য, তারিখ ও মানের চিহ্নসহ। মেঘে ঢাকা থাকলে আমরা অনুমান না করে বলি “পর্যাপ্ত তথ্য নেই”।"
                    en="Cloud-masked, field-level crop health with dates and quality flags. When clouds block the view we say “insufficient data” instead of guessing."
                  />
                </p>
              </div>
            </a>
            {/* Trend tile */}
            <div className="rounded-3xl border border-white/10 bg-forest-800 p-5 lg:col-span-2">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-paddy-300">
                <T bn="এই মৌসুম বনাম স্বাভাবিক" en="Season vs usual" />
              </div>
              <div className="mt-3 rounded-2xl bg-cream-50 p-2">
                <LineChart
                  width={360}
                  height={170}
                  min={0.3}
                  max={0.85}
                  yTicks={[0.4, 0.6, 0.8]}
                  xLabels={ndviTrend.labels}
                  series={[
                    { values: ndviTrend.baseline, color: "#9aa59d", dashed: true },
                    { values: ndviTrend.thisSeason, color: "#237c44", dots: true },
                  ]}
                />
              </div>
            </div>
            {/* Water tile */}
            <div className="rounded-3xl border border-white/10 bg-forest-800 p-5 lg:col-span-2">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-paddy-300">
                <T bn="সেচ · বোরো মৌসুম" en="Irrigation · Boro season" />
              </div>
              <div className="mt-1 font-display text-3xl font-semibold">
                <T bn="≈ ১,১০০ মিমি" en="≈ 1,100 mm" />
              </div>
              <div className="mt-3 rounded-2xl bg-cream-50 p-2">
                <BarChart width={360} height={110} values={plan.waterWeeks} labels={{}} highlight={[4, 5]} />
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <a key={f.href} href={f.href} className="group flex flex-col rounded-3xl border border-white/10 bg-forest-800/60 p-6 transition-colors hover:border-paddy-400/50 hover:bg-forest-800">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-paddy-400/15 text-paddy-300">
                  <Icon name={f.icon} size={22} />
                </span>
                <div className="mt-5 font-display text-xl font-semibold">
                  <T {...f.title} />
                </div>
                <div className="font-bn text-sm text-paddy-300/90">
                  <T bn={f.title.en} en={f.title.bn} />
                </div>
                <p className="mt-3 flex-1 font-bn text-sm leading-relaxed text-cream-200/75">
                  <T {...f.body} />
                </p>
                <span className="mt-5 inline-flex items-center gap-1 font-bn text-sm font-semibold text-paddy-300">
                  <T bn="স্ক্রিন খুলুন" en="Open screen" /> <Icon name="arrow" size={15} className="transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── BANGLA-FIRST ─────────────── */}
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 lg:grid-cols-2">
        <div className="relative mx-auto flex h-[560px] w-full max-w-md items-start justify-center">
          <div className="absolute left-0 top-10 w-[230px] -rotate-6 overflow-hidden rounded-[34px] border-[7px] border-forest-900 bg-white shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export screenshot */}
            <img src="/screens/crop-doctor.png" alt="Crop Doctor screen in Bangla" className="h-[470px] w-full object-cover object-top" />
          </div>
          <div className="absolute right-0 top-0 w-[250px] rotate-3 overflow-hidden rounded-[36px] border-[7px] border-forest-900 bg-white shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export screenshot */}
            <img src="/screens/dashboard.png" alt="Farmer dashboard in Bangla" className="h-[520px] w-full object-cover object-top" />
          </div>
        </div>
        <div>
          <Kicker>
            <T bn="মাঠের জন্য নকশা" en="Designed for the field" />
          </Kicker>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            <T bn="বাংলায় প্রথম। ভাঙা স্ক্রিনের অ্যান্ড্রয়েডেও চলে।" en="Bangla first. Built for a cracked-screen Android." />
          </h2>
          <ul className="mt-8 space-y-5">
            {[
              {
                i: "globe" as IconName,
                t: { bn: "বাংলা ও ইংরেজি — এক ক্লিকে", en: "Bangla and English — one tap" },
                b: { bn: "প্রতিটি লেখা, সংখ্যা ও সতর্কতা বাংলায়; কর্মকর্তা ও অংশীদারদের জন্য উপরের সুইচে ইংরেজি।", en: "Every label, number and alert is in Bangla, with English one tap away for officers and partners." },
              },
              {
                i: "wifi" as IconName,
                t: { bn: "কম ডেটা, সহজ ব্যবহার", en: "Low data, low friction" },
                b: { bn: "ছোট আকারের ছবি, বড় বোতাম আর দুর্বল নেটওয়ার্কের জন্য সংরক্ষিত তথ্য।", en: "Compressed previews, big touch targets and cached observations for patchy rural networks." },
              },
              {
                i: "shield" as IconName,
                t: { bn: "সৎ AI", en: "Honest AI" },
                b: { bn: "আস্থার মাত্রা, “চিনতে পারিনি” বিকল্প আর বিশেষজ্ঞ-পর্যালোচিত পরামর্শ — কখনো AI-তৈরি কীটনাশকের প্রেসক্রিপশন নয়।", en: "Confidence scores, “unable to identify” fallbacks and expert-reviewed guidance — never generated pesticide prescriptions." },
              },
              {
                i: "lock" as IconName,
                t: { bn: "রেকর্ডের মালিক কৃষক", en: "The farmer owns the record" },
                b: { bn: "কৃষক অনুমতি দিলেই অংশীদার পাসপোর্ট দেখতে পারে, আর যেকোনো সময় তা প্রত্যাহার করা যায়।", en: "Partners see a passport only after the farmer grants access, and access can be revoked anytime." },
              },
            ].map((x) => (
              <li key={x.t.en} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-leaf-100 text-leaf-700">
                  <Icon name={x.i} size={21} />
                </span>
                <div>
                  <div className="font-display text-lg font-semibold">
                    <T {...x.t} />
                  </div>
                  <p className="font-bn text-sm leading-relaxed text-ink-500">
                    <T {...x.b} />
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─────────────── IMPACT ─────────────── */}
      <section id="impact" className="bg-cream-200/60 py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Kicker>
            <T bn="জাতিসংঘের টেকসই উন্নয়ন লক্ষ্য" en="UN Sustainable Development Goals" />
          </Kicker>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            <T bn="যে প্রভাব আমরা মাপব — শুধু দাবি করব না।" en="Impact we will measure — not claim." />
          </h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              {
                t: "2.3",
                lead: true,
                h: { bn: "ক্ষুদ্র কৃষকের আয় ও উৎপাদনশীলতা", en: "Small-scale farmer income & productivity" },
                m: [
                  { bn: "ভিত্তিরেখার তুলনায় মৌসুমি খামার-আয়", en: "Farm income per season vs baseline" },
                  { bn: "বিঘাপ্রতি ফলন, পাইলট বনাম তুলনামূলক দল", en: "Yield per bigha, pilot vs control" },
                ],
              },
              {
                t: "2.4",
                h: { bn: "টেকসই ও সহনশীল চাষাবাদ", en: "Resilient, sustainable practices" },
                m: [
                  { bn: "৭২ ঘণ্টার মধ্যে সতর্কতায় সাড়া", en: "Alerts acted on within 72 h" },
                  { bn: "নথিভুক্ত সহনশীল চর্চা গ্রহণ", en: "Documented resilient practices adopted" },
                ],
              },
              {
                t: "8.10",
                h: { bn: "আর্থিক সেবায় প্রবেশাধিকার", en: "Access to financial services" },
                m: [
                  { bn: "সম্পূর্ণ ও অনুমতিসহ শেয়ার করা পাসপোর্ট", en: "Passports completed & shared with consent" },
                  { bn: "সমবায় / এনজিও ঋণে রেফারেল", en: "Referrals to cooperative / NGO finance" },
                ],
              },
            ].map((g) => (
              <div key={g.t} className={`rounded-3xl p-7 ${g.lead ? "bg-forest-900 text-cream-50" : "border border-cream-300 bg-cream-50"}`}>
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-xs uppercase tracking-[0.14em] ${g.lead ? "text-paddy-300" : "text-leaf-600"}`}>
                    {g.lead ? <T bn="প্রধান লক্ষ্য" en="Primary target" /> : <T bn="সহায়ক লক্ষ্য" en="Supporting target" />}
                  </span>
                  <span className={`font-display text-4xl font-semibold ${g.lead ? "text-paddy-400" : "text-forest-800"}`}>{g.t}</span>
                </div>
                <div className="mt-8 font-display text-xl font-semibold leading-snug">
                  <T {...g.h} />
                </div>
                <ul className={`mt-4 space-y-2 font-bn text-sm ${g.lead ? "text-cream-200/80" : "text-ink-700"}`}>
                  {g.m.map((x) => (
                    <li key={x.en} className="flex gap-2">
                      <Icon name="check" size={16} className={g.lead ? "mt-0.5 shrink-0 text-paddy-400" : "mt-0.5 shrink-0 text-leaf-600"} />
                      <T {...x} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-400">
            <T bn="ডেমোর ফলাফল প্রভাবের প্রমাণ নয় — এক মৌসুমের পাইলটে এই সূচকগুলো মাপা হবে।" en="Demo outputs are not evidence of impact — a one-season pilot will measure these indicators." />
          </p>
        </div>
      </section>

      {/* ─────────────── BUSINESS ─────────────── */}
      <section id="business" className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <Kicker>
              <T bn="টেকসই ব্যবসায়িক মডেল" en="Sustainable business model" />
            </Kicker>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              <T bn="কৃষকের জন্য বিনামূল্যে। খরচ দেয় চারপাশের প্রতিষ্ঠান।" en="Free for farmers. Paid by the system around them." />
            </h2>
            <p className="mt-5 font-bn leading-relaxed text-ink-700">
              <T
                bn="ব্যবহার বাড়াতে কৃষকের টুল বিনামূল্যে থাকবে। আয় আসবে বিশ্বাসযোগ্য খামার-তথ্য দরকার এমন প্রতিষ্ঠান থেকে, আর মধ্যস্বত্বভোগী কমানো বাজার থেকে।"
                en="Farmer tools stay free to drive adoption. Revenue comes from institutions that need trustworthy farm data and from the marketplace that removes middlemen."
              />
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-400">
              <T bn="দামগুলো প্রস্তাবিত অনুমান — সাক্ষাৎকারে যাচাই করা হবে।" en="Prices are proposed hypotheses, to be validated in interviews." />
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { who: { bn: "কৃষক", en: "Farmers" }, price: { bn: "বিনামূল্যে", en: "Free" }, sub: { bn: "মূল টুল", en: "core tools" }, note: { bn: "পরে প্রিমিয়াম বিশ্লেষণ · ৳৯৯/মাস", en: "Premium analytics later · ৳99/mo" }, icon: "users" as IconName },
              { who: { bn: "সমবায় ও এনজিও", en: "Cooperatives & NGOs" }, price: { bn: "৳২,৫০০", en: "৳2,500" }, sub: { bn: "প্রতি মাস · পাইলট", en: "per month · pilot" }, note: { bn: "অনুমতিসহ খামার রিপোর্ট, মাঠ পর্যবেক্ষণ", en: "Consented farm reports, field monitoring" }, icon: "chart" as IconName, hl: true },
              { who: { bn: "কৃষি বাজার", en: "Marketplace" }, price: { bn: "২–৩%", en: "2–3%" }, sub: { bn: "প্রতি বিক্রিতে কমিশন", en: "commission per sale" }, note: { bn: "সাথে পাইকারি ক্রেতার জন্য বিশেষ বিজ্ঞাপন", en: "Plus featured listings for bulk buyers" }, icon: "store" as IconName },
            ].map((p) => (
              <div key={p.who.en} className={`flex flex-col rounded-3xl p-6 ${p.hl ? "bg-paddy-400 text-forest-900" : "border border-cream-200 bg-cream-50"}`}>
                <Icon name={p.icon} size={24} />
                <div className="mt-6 font-bn text-sm font-semibold">
                  <T {...p.who} />
                </div>
                <div className="mt-1 font-display text-4xl font-semibold tracking-tight">
                  <T {...p.price} />
                </div>
                <div className="font-bn text-sm opacity-70">
                  <T {...p.sub} />
                </div>
                <div className={`mt-6 border-t pt-4 font-bn text-sm ${p.hl ? "border-forest-900/20" : "border-cream-200 text-ink-500"}`}>
                  <T {...p.note} />
                </div>
              </div>
            ))}
            <div className="rounded-3xl border border-dashed border-cream-300 p-6 sm:col-span-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-400">
                <T bn="উদাহরণমূলক ইউনিট ইকোনমিক্স" en="Illustrative unit economics" />
              </div>
              <div className="mt-2 font-bn text-ink-700">
                <T
                  bn={
                    <>
                      ১০টি সমবায় × ৳২,৫০০ = <b className="text-forest-800">৳২৫,০০০ / মাস</b>। প্রতিটির পরিবর্তনশীল খরচ ~৳৫০০ ধরলে অবদান ≈ <b className="text-forest-800">৳২০,০০০</b> (স্থায়ী খরচের আগে)।
                    </>
                  }
                  en={
                    <>
                      10 cooperatives × ৳2,500 = <b className="text-forest-800">৳25,000 / month</b>. At ~৳500 variable cost each, contribution ≈ <b className="text-forest-800">৳20,000</b> before fixed costs.
                    </>
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────── BUILD PLAN ─────────────── */}
      <section className="bg-forest-950 py-24 text-cream-50">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
          <div>
            <Kicker dark>
              <T bn="কীভাবে বানাব" en="How we build it" />
            </Kicker>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight">
              <T bn="বাস্তবসম্মত ১০ দিনের কাজ।" en="A realistic 10-day build." />
            </h2>
            <p className="mt-4 font-bn text-cream-200/75">
              <T
                bn="এই সাইটটি প্রথম রাউন্ডের স্থির (static) প্রোটোটাইপ। ব্যাকএন্ড, ডেটাবেস, API ও AI-এর সব কাজ হবে অফিশিয়াল বিল্ড পর্বে, ১১–২০ ডিসেম্বর ২০২৬।"
                en="This site is the static Round 1 prototype. All backend, database, API and AI work happens in the official build window, 11–20 December 2026."
              />
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {stack.map((s) => (
                <span key={s} className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-xs text-cream-200/85">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <ol className="relative space-y-0 border-l border-white/15 pl-8">
            {build.map((b) => (
              <li key={b.d.en} className="relative pb-7 last:pb-0">
                <span className="absolute -left-[37px] top-1 h-3 w-3 rounded-full border-2 border-forest-950 bg-paddy-400" />
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-paddy-300">
                  <T {...b.d} />
                </div>
                <div className="mt-1 font-bn text-lg">
                  <T {...b.t} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─────────────── CTA (real photo) + FOOTER ─────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="relative overflow-hidden rounded-[32px] px-8 py-16 text-center text-white">
          <Photo p={photos.baleCarry} credit="corner" className="absolute! inset-0" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-950/80 via-forest-950/70 to-forest-950/85" />
          <h2 className="relative font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            <T bn="একজন কৃষকের মৌসুম ঘুরে দেখুন।" en="Walk through a farmer's season." />
          </h2>
          <p className="relative mt-3 font-bn text-lg text-paddy-200">
            <T bn="রহিম ভাইয়ের উত্তর মাঠ — নমুনা ডেটা দিয়ে তৈরি ডেমো" en="Rahim's North field — a demo built on sample data" />
          </p>
          <a href="/app/" className="relative mt-8 inline-flex h-12 items-center gap-2 rounded-2xl bg-paddy-400 px-7 font-bn font-semibold text-forest-900 hover:bg-paddy-300">
            <T bn="প্রোটোটাইপ খুলুন" en="Open the prototype" /> <Icon name="arrow" size={18} />
          </a>
        </div>
      </section>
      <footer className="border-t border-cream-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-ink-500 md:flex-row md:items-center md:justify-between">
          <Logo />
          <p className="max-w-xl font-bn md:text-right">
            <T
              bn="Aethermind 2026-এর জন্য প্রথম রাউন্ডের স্থির প্রোটোটাইপ · সব ডেটা, নাম, দাম, স্যাটেলাইট ছবি ও সংবাদ কাল্পনিক · বাস্তব ছবিগুলো Wikimedia Commons থেকে, আলোকচিত্রীর নামসহ · MIT লাইসেন্সে ওপেন সোর্স · AI-সহায়তায় তৈরি (README দেখুন)।"
              en="Static Round 1 prototype for Aethermind 2026 · All data, names, prices, satellite imagery and news are simulated · Real photos are from Wikimedia Commons, credited to their photographers · Open source under the MIT License · Built with AI assistance (see README)."
            />
          </p>
        </div>
      </footer>
    </div>
  );
}
