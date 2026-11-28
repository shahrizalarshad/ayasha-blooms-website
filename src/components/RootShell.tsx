import { Cormorant_Garamond, EB_Garamond, Jost } from "next/font/google";
import type { Lang } from "@/lib/dict";
import "../app/globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-eb-garamond",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html
      lang={lang === "ms" ? "ms" : "en"}
      className={`${cormorant.variable} ${ebGaramond.variable} ${jost.variable}`}
    >
      <body className="bg-paper font-body text-[18px] leading-[1.55] text-ink antialiased sm:text-[19px]">
        {children}
      </body>
    </html>
  );
}
