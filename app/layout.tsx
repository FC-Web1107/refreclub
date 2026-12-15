import type { Metadata } from "next";
import { cormorantInfant, shipporiMincho } from "@/app/fonts";
import { content } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

/*
  フォントは app/fonts.ts で next/font/google から読み込む（CLAUDE.md セクション9）
  - 和文：Shippori Mincho B1 / 欧文：Cormorant Infant
*/

/*
  メタ情報（CLAUDE.md セクション28）
  - 値は lib/site-config.ts で設定する
  - ファビコンは app/ にファイルを置くと自動で出力される（npm run generate:icons）
*/
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s｜${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: { card: "summary_large_image" },
};

/*
  店舗情報の構造化データ（検索結果に店舗情報を出しやすくする）
  - 値はすべて content/site.json（調査台帳の事実）から入れる
*/
const { store } = content;
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: store.name.t,
  alternateName: store.nameEn.t,
  telephone: store.tel.t,
  address: {
    "@type": "PostalAddress",
    postalCode: "573-1106",
    addressRegion: "大阪府",
    addressLocality: "枚方市",
    streetAddress: "町楠葉1丁目9-20 第2ハイツ桑田205号",
    addressCountry: "JP",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "21:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "10:00", closes: "20:00" },
  ],
  sameAs: [store.instagram, store.hpb],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${shipporiMincho.variable} ${cormorantInfant.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
