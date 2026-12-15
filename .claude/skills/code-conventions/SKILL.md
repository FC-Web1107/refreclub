---
name: code-conventions
description: HP制作テンプレートのコードの書き方・className並び順・コメントアウト・配列データ管理のルール。TSXコンポーネントを実装/編集する時に読み込む。
---

# コードの書き方 詳細ガイド

CLAUDE.md セクション0・5・14・16〜18の詳細。矛盾がある場合は CLAUDE.md を優先する。

このテンプレートは複数の作業者が使い、ほかの作業者のコードを引き継ぐことがある。書き方が決められている箇所は、決められた一つの方法で書く。

## 基本ルール

- TypeScript で記述する
- 関数コンポーネントで作成する（`export function 〇〇Section() {}`）
- コンポーネント識別子は PascalCase、ファイル名は小文字ケバブケース
- props の型は `type` で定義する。`any` は使用しない
- 配列データはコンポーネント上部に定義する
- 同じ HTML 構造の繰り返しは `map()` で管理する
- 複雑な三項演算子を JSX 内に直接書かない
- 不要な `div` を増やさない
- 命名は意味が分かるものにする
- 使っていない import / 変数 / 関数を残さない
- 同じ Tailwind 指定を何度も繰り返す場合は、データ化・コンポーネント化で整理する
- `style={{ }}` は動的な値が必要な場合のみ使う
- 内部リンクは `next/link` の `Link`、外部リンク・`tel:`・`mailto:` は `<a>`

## className の書き方

並び順と行の分け方は、CLAUDE.md セクション16のとおりに統一する。

### 並び順（1 つの行の中での順番）

1. 配置（`relative` `sticky` `z-10` `order-1` `col-start-1 row-start-1` `col-span-5`）
2. margin（`mx-auto` `mt-[24px]`）
3. display（`flex` `grid` `block` `hidden` `inline-flex`）
4. サイズ（`aspect-[3/2]` `h-auto` `w-full` `min-h-[48px]` `max-w-[1280px]`）
5. Flexbox / Grid の詳細（`flex-1` `shrink-0` `snap-x` `grid-cols-3` `flex-col` `items-center` `justify-center`）
6. gap
7. overflow・角丸・枠線（`overflow-x-auto` `rounded-[16px]` `border`）
8. 背景・画像の収め方（`bg-[#f5f5f5]` `object-cover`）
9. padding
10. 文字（折り返し → 揃え → サイズ → 太さ → 行間 → 字間 → 色。`text-balance text-center text-[28px] font-bold leading-[1.4] tracking-[0.05em] text-[#333333]`）
11. 不透明度・影
12. 動き（`transition-opacity` `duration-300`）
13. 状態（`hover:` `focus-visible:`）

### 行の分け方

- クラスの文字列が 80 文字以下なら、1 行で書く
- 80 文字を超える場合は複数行にし、「無印 → `md:` → `lg:` → `xl:`」の順に、ブレークポイントごとに行を分ける
- 無印の行だけで 80 文字を超える場合は、「レイアウト（1〜9）」「文字（10）」「効果・状態（11〜13）」の 3 つの行に分ける。1 つのまとまりが 80 文字を超えても、それ以上は分けない
- 任意のプロパティや擬似要素の指定（`[scrollbar-width:none]` `[&::-webkit-scrollbar]:hidden`）は、無印の行のあとに、1 行にまとめる

```tsx
{/* 80 文字以下：1 行 */}
<h3 className="text-[20px] font-bold leading-[1.5] md:text-[24px]">

{/* 80 文字を超える：ブレークポイントごとに行を分ける */}
<div
  className="
    mx-auto flex w-full max-w-[1280px] flex-col items-center gap-[16px] px-[20px]
    md:gap-[24px] md:px-[42px]
    lg:flex-row
    xl:px-[64px]
  "
>

{/* 無印の行だけで 80 文字を超える：レイアウト / 文字 / 効果・状態 に分ける */}
<Link
  href="#contact"
  className="
    inline-flex min-h-[48px] items-center justify-center rounded-full bg-foreground px-[32px] py-[14px]
    text-[16px] font-bold leading-[1.5] text-background
    transition-opacity duration-300 hover:opacity-80 focus-visible:opacity-80
    md:px-[40px] md:py-[16px] md:text-[20px]
  "
>
```

サイズの値の書き方（Figma の px 値・ブレークポイントごとの値・幅の決め方）は [[responsive-layout]] を参照。

## コメントアウト

コメントは、次の 4 種類だけを残す。編集履歴・作業メモ（`{/* ここを修正しました */}` など）は残さない。

| 種類 | 書き方 | 例 |
|---|---|---|
| 何の表示か | タイトルだけを書く | `{/* 見出し */}` `{/* メイン画像（PC / SP 切り替え） */}` `{/* 投稿一覧（SP: 横スクロール / PC: グリッド） */}` |
| 未確定の文言・リンク・画像 | `TODO:` で始める | `{/* TODO: リンク先が未確定。確定後に差し替える */}` |
| ルールから外した理由（`absolute` を使った理由を含む） | `ルール外:` で始める | `{/* ルール外: 装飾の円を写真の角に重ねるため absolute を使用 */}` |
| 推定した値（Figma がなく PDF から読み取った値など） | `推定:` で始める | `{/* 推定: PDF から読み取った余白。Figma 受領後に差し替える */}` |

```tsx
{/* TODO: リンク先が未確定。確定後に差し替える */}
<Link href="#">詳しく見る</Link>
```

`ルール外:` のコメントを付けた箇所は、完了報告にも書く（引き継いだ作業者が、意図して外したものだと分かるようにする）。

## 書き方の自動点検（`npm run lint`）

機械的に判定できるルールは、`npm run lint` がエラーとして知らせる（設定は `eslint.config.mjs`。一覧は CLAUDE.md セクション16）。

- 点検されるもの：Tailwind 標準のサイズクラス、`w-screen`、`clamp()`・`vw`・`calc()`、`lg:` に書いたサイズの値、`!important`、内部リンクの `<a>`、`sizes` のない `next/image`、`any`
- 点検されないもの：`className` の並び順・行の分け方、`md:` の値の決め方。この 2 つは目で確認する
- 点検されるのは、`className` に直接書いた文字列だけ。クラスを変数に入れてから渡さない

理由があってルールから外す場合は、エラーが出た行の直前に、`ルール外:` の理由を添えて点検を外す。

```tsx
{/* eslint-disable-next-line no-restricted-syntax -- ルール外: 地図の埋め込みの高さを、画面の高さに合わせるため calc() を使用 */}
<div className="h-[calc(100svh-80px)] w-full">
```

- 理由のない `eslint-disable`、ファイル全体の `/* eslint-disable */` は書かない
- shadcn/ui でコンポーネントを追加したら、`eslint.config.mjs` の `SHADCN_GENERATED_FILES` にそのファイルのパスを足す（生成されたままの書き方でよいため）
- ルールを変える場合は、CLAUDE.md と `eslint.config.mjs` を同時に直す

## データ管理

メニュー・特徴・口コミ・FAQ・流れなど、同じ構造の繰り返しは配列データで管理し、`map()` で表示する。
画像パスは CLAUDE.md セクション11のディレクトリ規則に従う。

```tsx
const features = [
  {
    title: "特徴タイトル",
    text: "本文。",
    image: "/main/feature/feature-image-01.webp",
    alt: "特徴を説明する画像",
  },
  {
    title: "特徴タイトル",
    text: "本文。",
    image: "/main/feature/feature-image-02.webp",
    alt: "特徴を説明する画像",
  },
];
```

```tsx
{features.map((feature) => (
  <article key={feature.title}>{/* ... */}</article>
))}
```

`key` には配列内で一意な値を使う（同じタイトルが重複する場合は `id` を持たせる）。

## アニメーション

アニメーションは、参考サイトの動きを確認したうえで、自分の判断で付ける（CLAUDE.md セクション14）。
下から現れるフェードインは、テキストでも画像・カードでも `FadeIn`（`components/ui/fade-in.tsx`）を使い、同じ動きを独自に実装しない。すべての要素に一律で付ける必要はなく、意味のあるまとまりごとに付ける。

```tsx
import { FadeIn } from "@/components/ui/fade-in";
import { MOTION } from "@/lib/motion";

<FadeIn as="h2" className="...">見出し</FadeIn>
<FadeIn as="p" delay={MOTION.stagger} className="...">本文</FadeIn>
```

- 時間・イージング・移動量・時間差は `lib/motion.ts` の定数 `MOTION` を使い、箇所ごとに数値を書かない
- ファーストビューの見出し・リード文・ボタンは、`duration={MOTION.durationShort}` を渡す（動き始めてから 0.6 秒以内に表示を終える。時間差は合計 0.2 秒まで）
- ホバー・フォーカスの変化は `transition-*` と `duration-300` で書き、`hover:` と `focus-visible:` の両方に同じ変化を付ける
- `FadeIn` でできない動きを複数の箇所で使う場合は、`components/ui/` に小さな Client Component として作る。動きを付けるためだけに、セクション全体を `"use client"` にしない

## 改行の調整

テキストの改行は、Figma の基準幅で再現したうえで、すべての確認幅で読みやすくなるように調整する（CLAUDE.md セクション6、[[responsive-layout]]）。

- 中間幅で 1 文字〜数文字だけ次の行に落ちる場合は、その `<br />` を削除して自然な折り返しに任せる
- 特定の幅でだけ改行したい場合は `<br className="hidden xl:block" />` `<br className="md:hidden" />` で出し分ける
- 途中で折り返したくないまとまりは `<span className="inline-block">` で包む
- 見出しには `text-balance` を使ってよい
