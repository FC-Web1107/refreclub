import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/*
  Next.js 16 で `next lint` が廃止されたため、ESLint CLI（flat config）で実行する。
  `npm run lint`（= `eslint .`）で動く。

  CLAUDE.md の書き方のルールのうち、機械的に判定できるものは、ここで点検する（下の「書き方のルールの点検」）。
  - ルールを変える場合は、CLAUDE.md とこのファイルを同時に直す
  - 並び順（CLAUDE.md セクション16）と `md:` の値の決め方（セクション5）は、ここでは点検していない
*/

/*
  shadcn/ui が生成したファイル（`npx shadcn add 〜` で components/ui/ に追加されたもの）。
  生成されたままの書き方でよいので、書き方の点検から外す（CLAUDE.md セクション1）。
  コンポーネントを追加したら、ここにパスを足す。自分で作ったファイル（fade-in.tsx など）は足さない。
  例：["components/ui/button.tsx", "components/ui/accordion.tsx"]
*/
const SHADCN_GENERATED_FILES = [];

// クラス名の前に付く部分（行頭または空白 ＋ `md:` `hover:` などの接頭辞 ＋ マイナス記号）
const CLASS_START = String.raw`(^|\s)(\S*:)?-?`;
const CLASS_END = String.raw`(\s|$)`;
// Tailwind 標準の数値（0 は対象外。`w-1/2` などの割合は、後ろが空白でないので一致しない）
const SCALE = String.raw`(?!0(\s|$))\d+(\.\d+)?`;

// className の中の文字列（通常の文字列とテンプレートリテラル）に対する点検を作る
function classNameRule(pattern, message) {
  return [
    { selector: `JSXAttribute[name.name="className"] Literal[value=/${pattern}/]`, message },
    { selector: `JSXAttribute[name.name="className"] TemplateElement[value.raw=/${pattern}/]`, message },
  ];
}

const SIZE_MESSAGE =
  "Tailwind 標準のサイズクラスは使わず、Figma の px 値を任意値で書く（例：text-[18px] / px-[20px] / rounded-[16px]）。→ CLAUDE.md セクション5";

const styleRules = [
  // 文字サイズ：text-sm / text-lg / text-2xl など
  ...classNameRule(`${CLASS_START}text-(xs|sm|base|lg|xl|[2-9]xl)${CLASS_END}`, SIZE_MESSAGE),
  // 余白・位置：p-4 / mt-8 / gap-6 / top-4 など
  ...classNameRule(
    `${CLASS_START}(p|px|py|pt|pr|pb|pl|ps|pe|m|mx|my|mt|mr|mb|ml|ms|me|gap|gap-x|gap-y|space-x|space-y|inset|inset-x|inset-y|top|right|bottom|left|start|end|translate-x|translate-y)-${SCALE}${CLASS_END}`,
    SIZE_MESSAGE,
  ),
  // 幅・高さ：w-64 / h-12 / max-w-xl など
  ...classNameRule(
    `${CLASS_START}((w|h|size|min-w|min-h|max-w|max-h|basis)-${SCALE}|max-w-(xs|sm|md|lg|xl|[2-7]xl|prose|screen-(sm|md|lg|xl|2xl)))${CLASS_END}`,
    SIZE_MESSAGE,
  ),
  // 角丸：rounded / rounded-lg / rounded-t-xl など（rounded-full と rounded-none は使ってよい）
  ...classNameRule(
    `${CLASS_START}rounded(-(t|r|b|l|tl|tr|br|bl|s|e|ss|se|ee|es))?(-(sm|md|lg|xl|2xl|3xl))?${CLASS_END}`,
    SIZE_MESSAGE,
  ),
  // 線の太さ：border-2 / border-t-4 など（1px の border / border-t は使ってよい）
  ...classNameRule(`${CLASS_START}border(-(x|y|t|r|b|l|s|e))?-(2|4|8)${CLASS_END}`, SIZE_MESSAGE),
  // 画面幅より大きくなりうる幅
  ...classNameRule(
    `${CLASS_START}w-screen${CLASS_END}`,
    "w-screen（100vw）は使わず w-full を使う（スクロールバーの分だけはみ出すため）。→ CLAUDE.md セクション5",
  ),
  // clamp() / calc() / vw
  ...classNameRule(
    String.raw`(clamp\(|calc\(|\dvw)`,
    "clamp()・vw・calc() でサイズを変化させない。無印・md:・xl: に px の値を書く。→ CLAUDE.md セクション5",
  ),
  // lg: にサイズの値を書いている
  ...classNameRule(
    String.raw`(^|\s)(\S*:)?lg:-?(text-\[\d|(p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml|gap|gap-x|gap-y|w|h|size|min-w|min-h|max-w|max-h|rounded|leading|tracking|translate-x|translate-y|top|right|bottom|left|inset)-\[)`,
    "lg: はレイアウトの切り替え（縦積み → 横並び、カラム数）にだけ使う。サイズの値は md: と xl: に書く。→ CLAUDE.md セクション5",
  ),
  // !important（Tailwind の ! 修飾子）
  ...classNameRule(
    String.raw`(^|\s)(\S*:)?!\S|\S!(\s|$)`,
    "!important（Tailwind の ! 修飾子）は使わない。→ CLAUDE.md セクション1",
  ),
  // 内部リンクに <a> を使っている（https: / tel: / mailto: などで始まらない href。PDF などのファイルへのリンクは <a> でよい）
  {
    selector: String.raw`JSXOpeningElement[name.name="a"] > JSXAttribute[name.name="href"][value.value=/^(?![a-z][a-z0-9+.-]*:)(?!.*[.](pdf|zip|docx?|xlsx?|pptx?|csv|png|jpe?g|webp|svg)$)/i]`,
    message:
      "サイト内のページ遷移・アンカーリンクには next/link の Link を使う（<a> は外部サイト・tel:・mailto:・ファイル用）。→ CLAUDE.md セクション18",
  },
  // next/image に sizes がない（unoptimized を付ける Instagram の投稿画像は除く）
  {
    selector:
      'JSXOpeningElement[name.name="Image"]:not(:has(JSXAttribute[name.name="sizes"])):not(:has(JSXAttribute[name.name="unoptimized"]))',
    message:
      'next/image には sizes を付ける（画面幅いっぱいなら sizes="100vw"）。→ CLAUDE.md セクション12',
  },
];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // 書き方のルールの点検
    files: ["**/*.{ts,tsx}"],
    ignores: SHADCN_GENERATED_FILES,
    rules: {
      "no-restricted-syntax": ["error", ...styleRules],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
