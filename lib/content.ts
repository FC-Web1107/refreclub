import site from "@/content/site.json";

/*
  ページに出す文章は content/site.json にまとめている（調査台帳の事実ID付き）
  - 文章は { t: "文章", f: ["F-001"] }、口コミは { t: "本文", r: ["R-01"] } の形
  - 事実に基づかない固定の見出し・ボタン文言は labels に置く
  - コンポーネントでは tx() で文章だけを取り出して表示する
*/

export type Text = { t: string; f?: string[]; r?: string[]; x?: string };

export const content = site;

export function tx(text: Text): string {
  return text.t;
}
