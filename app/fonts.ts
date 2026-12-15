import { Cormorant_Infant, Shippori_Mincho_B1 } from "next/font/google";

/*
  フォント（CLAUDE.md セクション9）
  - 和文：Shippori Mincho B1（参考サイトと同じ書体。Google Fonts）
  - 欧文の見出し：Cormorant Infant（参考サイトと同じ書体。Google Fonts）
  - 使うウェイトだけを読み込む
*/
export const shipporiMincho = Shippori_Mincho_B1({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-mincho",
});

export const cormorantInfant = Cormorant_Infant({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
  variable: "--font-latin",
});
