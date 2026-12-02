/**
 * SAMPLE DATA ONLY — Round 1 static prototype.
 * Every value here is illustrative (names, prices, satellite values, news).
 * Nothing is fetched from an API or database. Real integrations start in the
 * official build window (from 11 Dec 2026, 12:00 PM).
 * Every user-facing string has a Bangla (bn) and English (en) version.
 */
import { photos } from "./photos";

const L = (bn: string, en: string) => ({ bn, en });

export const farmer = {
  name: L("রহিম উদ্দিন", "Rahim Uddin"),
  short: L("রহিম ভাই", "Rahim"),
  initial: "র",
  id: "AGX-KUR-00421",
  district: L("কুড়িগ্রাম সদর", "Kurigram Sadar"),
};

export const field = {
  name: L("উত্তর মাঠ", "North field"),
  crop: L("আমন ধান", "Aman rice"),
  bigha: 2.5,
  decimal: 82.5,
  dayOfSeason: 105,
  harvestInDays: 12,
  ndvi: 0.61,
  baseline: 0.66,
  stressedPct: 12,
  imageDate: L("২৮ নভেম্বর ২০২৬", "28 Nov 2026"),
  clearPct: 86,
  pixels: 312,
};

export const ndviTrend = {
  labels: [L("আগ", "Aug"), "", L("সেপ্ট", "Sep"), "", L("অক্টো", "Oct"), "", L("নভে", "Nov"), L("শেষ", "Now")],
  thisSeason: [0.35, 0.47, 0.6, null, 0.75, 0.78, 0.72, 0.61],
  baseline: [0.33, 0.45, 0.58, 0.67, 0.74, 0.79, 0.76, 0.66],
};

export const diagnosis = [
  {
    id: "brown",
    sampleLabel: L("নমুনা ১", "Sample 1"),
    name: L("বাদামি দাগ রোগ", "Brown spot"),
    sci: "Bipolaris oryzae",
    confidence: 87,
    photo: photos.brownSpot,
    others: [
      { name: L("ব্লাস্ট", "Blast"), p: 8 },
      { name: L("সুস্থ পাতা", "Healthy"), p: 3 },
      { name: L("অন্যান্য", "Other"), p: 2 },
    ],
    steps: [
      L("আক্রান্ত পাতাগুলো চিহ্নিত করুন, ৩ দিন পর আবার ছবি তুলুন", "Mark the affected leaves and photograph them again in 3 days"),
      L("জমিতে পটাশ সারের ঘাটতি আছে কিনা যাচাই করুন", "Check whether the field is short of potash (MoP) fertiliser"),
      L("কোনো ওষুধ দেওয়ার আগে উপসহকারী কৃষি কর্মকর্তার পরামর্শ নিন", "Talk to your Sub-Assistant Agriculture Officer before applying any chemical"),
    ],
    tone: "sun" as const,
  },
  {
    id: "blast",
    sampleLabel: L("নমুনা ২", "Sample 2"),
    name: L("ব্লাস্ট রোগ", "Rice blast"),
    sci: "Magnaporthe oryzae",
    confidence: 74,
    photo: photos.blast,
    others: [
      { name: L("বাদামি দাগ", "Brown spot"), p: 15 },
      { name: L("শিথ ব্লাইট", "Sheath blight"), p: 6 },
      { name: L("অন্যান্য", "Other"), p: 5 },
    ],
    steps: [
      L("জমিতে পানি ধরে রাখুন, শুকিয়ে যেতে দেবেন না", "Keep water standing in the field — don't let it dry out"),
      L("অতিরিক্ত ইউরিয়া প্রয়োগ আপাতত বন্ধ রাখুন", "Pause any extra urea for now"),
      L("দ্রুত উপসহকারী কৃষি কর্মকর্তাকে মাঠে ডাকুন", "Ask the agriculture officer to visit the field soon"),
    ],
    tone: "clay" as const,
  },
  {
    id: "unknown",
    sampleLabel: L("নমুনা ৩", "Sample 3"),
    name: L("চিনতে পারিনি", "Unable to identify"),
    sci: "low confidence",
    confidence: 41,
    photo: null,
    others: [
      { name: L("বাদামি দাগ", "Brown spot"), p: 22 },
      { name: L("সুস্থ পাতা", "Healthy"), p: 19 },
      { name: L("টুংরো", "Tungro"), p: 18 },
    ],
    steps: [
      L("ঝাপসা বা অন্ধকার ছবি — দিনের আলোয় পাতার কাছ থেকে আবার তুলুন", "Blurry or dark photo — retake it close to the leaf in daylight"),
      L("ছবিটি বিশেষজ্ঞের কাছে পর্যালোচনার জন্য পাঠানো হয়েছে", "The photo has been sent to an expert for review"),
      L("ততক্ষণ কোনো ওষুধ প্রয়োগ করবেন না", "Don't apply any chemical until then"),
    ],
    tone: "ink" as const,
  },
];

export const plan = {
  crop: L("বোরো ধান", "Boro rice"),
  season: L("ডিসেম্বর ২০২৬ – মে ২০২৭", "Dec 2026 – May 2027"),
  pump: L("ডিজেল শ্যালো পাম্প", "Diesel shallow pump"),
  waterWeeks: [6, 6, 10, 12, 120, 115, 45, 45, 48, 52, 55, 58, 62, 66, 70, 74, 78, 66, 56, 40, 20],
  waterLabels: { 0: L("ডিসে", "Dec"), 4: L("জানু", "Jan"), 9: L("ফেব্রু", "Feb"), 13: L("মার্চ", "Mar"), 17: L("এপ্রি", "Apr") } as Record<number, { bn: string; en: string }>,
  waterMm: 1100,
  waterRange: "1,000–1,200",
  cubicM: 3700,
  pumpHours: "62–74",
  dieselL: "56–67",
  costs: [
    { name: L("জমি চাষ (পাওয়ার টিলার)", "Land preparation (power tiller)"), v: 3750 },
    { name: L("বীজ ও বীজতলা", "Seed & seedbed"), v: 1500 },
    { name: L("সার (ইউরিয়া, TSP, MoP)", "Fertiliser (urea, TSP, MoP)"), v: 6250 },
    { name: L("সেচ (ডিজেল + পাম্প ভাড়া)", "Irrigation (diesel + pump hire)"), v: 9000, water: true },
    { name: L("বালাইনাশক", "Pest control"), v: 2000 },
    { name: L("শ্রমিক (রোপণ, নিড়ানি, কাটা)", "Labour (planting, weeding, harvest)"), v: 12500 },
    { name: L("মাড়াই ও পরিবহন", "Threshing & transport"), v: 3000 },
  ],
  cash: [
    { m: L("ডিসে", "Dec"), v: 5250 },
    { m: L("জানু", "Jan"), v: 14000 },
    { m: L("ফেব্রু", "Feb"), v: 8500 },
    { m: L("মার্চ", "Mar"), v: 5000 },
    { m: L("এপ্রি", "Apr"), v: 2250 },
    { m: L("মে", "May"), v: 3000 },
  ],
  yieldMaund: 44,
  yieldTon: "1.75",
  pricePerMaund: 1300,
};

export const listings = [
  { kind: "rice", photo: photos.baleCarry, name: L("আমন ধান (স্বর্ণা)", "Aman paddy (Swarna)"), qty: L("৪০ মণ", "40 maund"), price: 1320, unit: L("মণ", "maund"), seller: L("আব্দুল করিম", "Abdul Karim"), place: L("উলিপুর · ৬ কিমি", "Ulipur · 6 km"), when: L("ফসল কাটা ১০ ডিসে", "Harvest 10 Dec"), fair: true, badges: ["sat", "health"] },
  { kind: "veg", photo: photos.vegMarket, name: L("ফুলকপি", "Cauliflower"), qty: L("৮০০ পিস", "800 pcs"), price: 25, unit: L("পিস", "pc"), seller: L("সালমা বেগম", "Salma Begum"), place: L("রাজারহাট · ১১ কিমি", "Rajarhat · 11 km"), when: L("এখনই প্রস্তুত", "Ready now"), fair: true, badges: ["passport"] },
  { kind: "rice", photo: null, name: L("আমন ধান (মোটা)", "Aman paddy (coarse)"), qty: L("১৫ মণ", "15 maund"), price: 1450, unit: L("মণ", "maund"), seller: L("জসিম উদ্দিন", "Jasim Uddin"), place: L("চিলমারী · ১৮ কিমি", "Chilmari · 18 km"), when: L("ফসল কাটা ১৪ ডিসে", "Harvest 14 Dec"), fair: false, badges: ["sat"] },
  { kind: "potato", photo: photos.potato, name: L("আলু বীজ (ডায়মন্ড)", "Seed potato (Diamant)"), qty: L("১২ মণ", "12 maund"), price: 1800, unit: L("মণ", "maund"), seller: L("নুরুল ইসলাম", "Nurul Islam"), place: L("নাগেশ্বরী · ২২ কিমি", "Nageshwari · 22 km"), when: L("এখনই প্রস্তুত", "Ready now"), fair: true, badges: ["passport", "health"] },
] as const;

export const news = [
  {
    tone: "clay" as const,
    icon: "cloud" as const,
    photo: photos.kurigram,
    tag: L("আবহাওয়া", "Weather"),
    h: L("উত্তরাঞ্চলে শৈত্যপ্রবাহের আশঙ্কা, রাতের তাপমাত্রা নামতে পারে", "Cold wave likely in the north as night temperatures drop"),
    s: L("বোরো বীজতলা রাতে পলিথিন দিয়ে ঢেকে রাখুন। আগামী সপ্তাহে তাপমাত্রা ১০°-এর নিচে নামতে পারে।", "Cover Boro seedbeds with polythene at night. Temperatures may fall below 10° next week."),
    why: L("আপনার জেলা", "Your district"),
    t: L("২ ঘণ্টা আগে", "2 hours ago"),
  },
  {
    tone: "sun" as const,
    icon: "taka" as const,
    photo: photos.bales,
    tag: L("বাজারদর", "Prices"),
    h: L("নতুন আমন ধানের দাম মণপ্রতি ৫০ টাকা বেড়েছে", "New Aman paddy up ৳50 per maund"),
    s: L("স্থানীয় হাটে মোটা ধানের চাহিদা বেড়েছে। বিক্রির আগে অ্যাপের বাজারদর মিলিয়ে নিন।", "Demand for coarse paddy is up at local markets. Check the in-app price guide before you sell."),
    why: L("আমন ধান", "Aman rice"),
    t: L("৫ ঘণ্টা আগে", "5 hours ago"),
  },
  {
    tone: "leaf" as const,
    icon: "shield" as const,
    photo: photos.transplanting,
    tag: L("প্রণোদনা", "Support"),
    h: L("বোরো মৌসুমে ক্ষুদ্র কৃষকদের জন্য বিনামূল্যে বীজ ও সার", "Free seed and fertiliser for small farmers this Boro season"),
    s: L("ক্ষুদ্র ও প্রান্তিক কৃষকরা উপজেলা কৃষি অফিসে নিবন্ধন করে সহায়তা পেতে পারেন।", "Small and marginal farmers can register at the Upazila agriculture office to receive support."),
    why: L("বোরো ধান", "Boro rice"),
    t: L("গতকাল", "Yesterday"),
  },
  {
    tone: "plum" as const,
    icon: "leaf" as const,
    photo: null,
    tag: L("রোগবালাই", "Pests & disease"),
    h: L("আমন ধানে বাদামি দাগ রোগের প্রকোপ বাড়ছে", "Brown spot cases rising in Aman rice"),
    s: L("পটাশের ঘাটতিযুক্ত জমিতে ঝুঁকি বেশি। সন্দেহ হলে ফসলের ডাক্তারে ছবি তুলে দেখুন।", "Fields short of potash are most at risk. If in doubt, check a leaf photo with Crop Doctor."),
    why: L("আপনার মাঠ", "Your field"),
    t: L("২ দিন আগে", "2 days ago"),
  },
];

export const timeline = [
  { tone: "river" as const, icon: "sat" as const, d: L("২৮ নভেম্বর", "28 Nov"), t: L("স্যাটেলাইট পর্যবেক্ষণ", "Satellite observation"), s: L("NDVI ০.৬১ · উত্তর-পূর্বে চাপ", "NDVI 0.61 · stress in the north-east"), src: L("Sentinel-2", "Sentinel-2"), verified: true },
  { tone: "leaf" as const, icon: "leaf" as const, d: L("২৯ নভেম্বর", "29 Nov"), t: L("ফসলের ডাক্তার", "Crop Doctor"), s: L("বাদামি দাগ রোগ (৮৭%) · কর্মকর্তাকে পাঠানো", "Brown spot (87%) · sent to officer"), src: L("AI মডেল", "AI model"), verified: true },
  { tone: "sun" as const, icon: "taka" as const, d: L("২৫ নভেম্বর", "25 Nov"), t: L("খরচ: পটাশ সার", "Cost: potash fertiliser"), s: L("৳৮৫০ · রসিদের ছবি সংযুক্ত", "৳850 · receipt photo attached"), src: L("রসিদ", "Receipt"), verified: true },
  { tone: "sun" as const, icon: "taka" as const, d: L("২ সেপ্টেম্বর", "2 Sep"), t: L("খরচ: শ্রমিক (নিড়ানি)", "Cost: labour (weeding)"), s: L("৳২,৪০০", "৳2,400"), src: L("কৃষকের তথ্য", "Farmer entry"), verified: false },
  { tone: "leaf" as const, icon: "leaf" as const, d: L("১৮ আগস্ট", "18 Aug"), t: L("রোপণ", "Transplanting"), s: L("আমন ধান রোপণ · ২.৫ বিঘা", "Aman rice planted · 2.5 bigha"), src: L("কৃষকের তথ্য", "Farmer entry"), verified: false },
];

export const ledger = [
  { d: L("২৫ নভে", "25 Nov"), item: L("পটাশ সার (MoP)", "Potash (MoP)"), cat: L("সার", "Fertiliser"), v: -850, proof: true },
  { d: L("১০ নভে", "10 Nov"), item: L("বালাইনাশক", "Pesticide"), cat: L("বালাই", "Pest"), v: -1200, proof: true },
  { d: L("২০ অক্টো", "20 Oct"), item: L("ইউরিয়া সার", "Urea"), cat: L("সার", "Fertiliser"), v: -2100, proof: true },
  { d: L("২ সেপ্টে", "2 Sep"), item: L("শ্রমিক (নিড়ানি)", "Labour (weeding)"), cat: L("শ্রম", "Labour"), v: -2400, proof: false },
  { d: L("১৮ আগ", "18 Aug"), item: L("রোপণ শ্রমিক", "Planting labour"), cat: L("শ্রম", "Labour"), v: -6500, proof: false },
  { d: L("১২ আগ", "12 Aug"), item: L("জমি চাষ", "Ploughing"), cat: L("চাষ", "Tillage"), v: -3500, proof: true },
];
