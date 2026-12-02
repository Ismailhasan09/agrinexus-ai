/**
 * Real photographs used in the prototype — all from Wikimedia Commons under open
 * licences, stored in public/photos/ (1280 px + 480 px "-sm" thumbnails, cropped only
 * by CSS) and credited on the image and in the README.
 * Everything else (satellite mosaics, charts, illustrated leaves/produce) is a
 * programmatic illustration.
 */
export type Photo = {
  /** local file name in public/photos/ */
  slug: string;
  /** original file name on Wikimedia Commons */
  file: string;
  author: string;
  license: string;
  alt: { bn: string; en: string };
  /** CSS object-position, to keep the subject in frame when cropped */
  pos?: string;
};

export function photoSrc(p: Photo, width = 1280) {
  return width <= 500 ? `/photos/${p.slug}-sm.jpg` : `/photos/${p.slug}.jpg`;
}

export function photoPage(p: Photo) {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file.replace(/ /g, "_"))}`;
}

export const photos = {
  transplanting: {
    slug: "transplanting",
    file: "Farmer working in a field, Bangladesh.jpg",
    author: "Md. Alamgir Kobir",
    license: "CC BY-SA 4.0",
    alt: { bn: "জলাবদ্ধ জমিতে ধানের চারা রোপণ করছেন একজন কৃষক", en: "A farmer transplanting rice seedlings in a flooded field, Bangladesh" },
    pos: "50% 60%",
  },
  harvest: {
    slug: "harvest",
    file: "Rice harvesting by farmers in a wetland field, Bangladesh 2026 02.jpg",
    author: "A S M Jobaer",
    license: "CC BY-SA 4.0",
    alt: { bn: "জলাভূমির পাশে কৃষকেরা ধান কাটছেন", en: "Farmers harvesting rice beside a wetland, Bangladesh" },
    pos: "50% 40%",
  },
  kurigram: {
    slug: "kurigram",
    file: "Rice field scene, Kurigram, Bangladesh.jpg",
    author: "Tanvir Rahat",
    license: "CC BY-SA 4.0",
    alt: { bn: "কুড়িগ্রামের একটি ধানক্ষেত", en: "A rice field in Kurigram, Bangladesh" },
    pos: "50% 70%",
  },
  bales: {
    slug: "bales",
    file: "Paddy Harvest 01.jpg",
    author: "Zaheed Sarwer Khan",
    license: "CC BY 4.0",
    alt: { bn: "কাঁধে ধানের আঁটি নিয়ে যাচ্ছেন একজন কৃষক", en: "A farmer carrying bundles of harvested paddy" },
    pos: "50% 35%",
  },
  baleCarry: {
    slug: "baleCarry",
    file: "Carrying paddy bales 01.jpg",
    author: "Zaheed Sarwer Khan",
    license: "CC BY 4.0",
    alt: { bn: "পাকা ধানক্ষেতে ধানের আঁটি বহন", en: "Carrying paddy bales through a ripe rice field" },
    pos: "50% 40%",
  },
  brownSpot: {
    slug: "brownSpot",
    file: "Cochliobolus miyabeanus.jpg",
    author: "Donald Groth, LSU AgCenter",
    license: "CC BY 3.0 US",
    alt: { bn: "ধানের পাতায় বাদামি দাগ রোগের লক্ষণ", en: "Brown spot lesions on a rice leaf" },
    pos: "30% 50%",
  },
  blast: {
    slug: "blast",
    file: "Rice blast symptoms.jpg",
    author: "Donald Groth, LSU AgCenter",
    license: "Public domain",
    alt: { bn: "ধানের ব্লাস্ট রোগের লক্ষণ", en: "Rice blast symptoms on stems" },
    pos: "50% 50%",
  },
  vegMarket: {
    slug: "vegMarket",
    file: "Naga Bazar vegetables morning.jpg",
    author: "NagaBazarRajshahi",
    license: "CC BY-SA 4.0",
    alt: { bn: "সকালের হাটে সবজি বিক্রি", en: "Vegetable sellers at a morning bazaar, Rajshahi" },
    pos: "50% 45%",
  },
  potato: {
    slug: "potato",
    file: "A Bangladeshi woman works on a potato field.jpg",
    author: "Hridoye Mati O Manush",
    license: "CC BY 2.0",
    alt: { bn: "আলুক্ষেতে কাজ করছেন একজন নারী কৃষক", en: "A woman farmer harvesting potatoes, Bangladesh" },
    pos: "50% 55%",
  },
} satisfies Record<string, Photo>;

