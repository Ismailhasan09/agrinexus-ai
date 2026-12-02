import type { Metadata, Viewport } from "next";
import { Anek_Bangla, Bricolage_Grotesque, Hind_Siliguri, Inter, JetBrains_Mono } from "next/font/google";
import { LangSync } from "@/components/LangToggle";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const anek = Anek_Bangla({ variable: "--font-anek", subsets: ["bengali", "latin"] });
const hind = Hind_Siliguri({ variable: "--font-hind", subsets: ["bengali", "latin"], weight: ["400", "500", "600", "700"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AgriNexus AI — From a leaf photo to a loan-ready farm record",
  description:
    "Bangla-first agricultural intelligence for smallholder rice farmers in Bangladesh: crop disease checks, satellite field health, crop planning, a direct marketplace and a farmer-controlled Digital Farm Passport. Static Round 1 prototype — simulated data.",
};

export const viewport: Viewport = {
  themeColor: "#0c2416",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={`${bricolage.variable} ${inter.variable} ${anek.variable} ${hind.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <head>
        {/* Apply the saved language before first paint (static site — no server). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var l=localStorage.getItem("agx-lang");if(l==="en"||l==="bn"){document.documentElement.dataset.lang=l;document.documentElement.lang=l}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <LangSync />
        {children}
      </body>
    </html>
  );
}
