import { Cormorant_Garamond, EB_Garamond, Jost } from "next/font/google";
import type { Lang } from "@/lib/dict";
import "../app/globals.css";

const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const garamond = EB_Garamond({ subsets: ["latin"], variable: "--font-garamond", display: "swap" });

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang === "ms" ? "ms" : "en"} className={`${jost.variable} ${cormorant.variable} ${garamond.variable}`}>
      <body className="bg-blush font-body text-ink antialiased">{children}</body>
    </html>
  );
}
