---
name: responsive-layout
description: HP制作テンプレートのサイズ指定とレスポンシブ対応の詳細(Figmaのpx値の書き方・ブレークポイントごとの値・幅の決め方・文字サイズの目安・テキストの改行の調整・横スクロールの防止・Swiperへの値の渡し方)。フォントサイズ/余白/幅/高さ/角丸/gapを実装する時、Figmaの行間・字間を換算する時、中間幅の表示や改行を整える時に読み込む。
---

# サイズ指定とレスポンシブ 詳細ガイド

CLAUDE.md セクション5・6の詳細。矛盾がある場合は CLAUDE.md を優先する。

サイズは、次の4つを満たすように書く。作業者が変わっても同じコードになるよう、書き方は一つに統一している。

| 条件 | 内容 |
|---|---|
| 基準幅で一致する | 幅390pxでSPデザイン、幅1280pxでPCデザインの数値と一致する |
| 画面幅に収まる | どの画面幅でも、横スクロールなしでページ全体が見える |
| 文字が読める | 本文14px以上（基本は16px前後）、注釈は12px程度まで |
| 広げすぎない | 1280pxを超える画面で、通常コンテンツを拡大し続けない |

## 値の書き方

Figmaのpx値を、Tailwindの任意値でそのまま書く。

```tsx
className="text-[28px] leading-[1.4] tracking-[0.05em]"
className="px-[20px] py-[64px] gap-[24px]"
className="rounded-[16px]"
```

- Tailwind標準のサイズクラス（`text-lg` `p-4` `gap-6` `rounded-xl` など）は使わない。値が一致していても使わない（同じ値に二通りの書き方ができてしまうため）
- この決まりの対象は、pxで表すサイズ（文字サイズ・余白・幅・高さ・角丸・線の太さ）である
- 例外として使ってよい標準クラスは、次のものだけとする

| 種類 | 使ってよいクラス |
|---|---|
| px値を持たないもの | `w-full` `w-auto` `h-full` `h-auto` `max-w-full` `mx-auto` `rounded-full` |
| 1pxを表すもの | `border`（`border-t` などを含む）`h-px` `w-px` |
| 比率を表すもの | `flex-1` `grid-cols-3` `col-span-5` `aspect-[w/h]` `aspect-square` |
| 値が0のもの | `p-0` `m-0` `gap-0` `min-w-0` |

- 色・不透明度・重なり順・時間はサイズではないので、Tailwindにある値は標準クラスで書く（`opacity-80` `z-10` `duration-300`）。Tailwindにない値だけ任意値にする（`opacity-[0.35]`）
- shadcn/uiで追加したコンポーネント（`components/ui/` に生成されるファイル）は、生成されたままの書き方でよい（追加したら、`eslint.config.mjs` の `SHADCN_GENERATED_FILES` にパスを足す）
- 標準のサイズクラス・`clamp()`・`vw`・`calc()`・`lg:` のサイズは、`npm run lint` がエラーとして知らせる

## ブレークポイントごとの値

| 書く場所 | 入れる値 |
|---|---|
| 無印 | SPデザイン（390px）の値 |
| `md:`（768px〜） | 下の表で決まる値 |
| `xl:`（1280px〜） | PCデザイン（1280px）の値 |

768〜1279pxはFigmaにない画面幅である。PCデザインの値をそのまま当てると、見出しが大きすぎる・余白が広すぎることがあるので、`md:` の値はSPとPCの値から次のように決める。

| SPの値とPCの値 | 書き方 | 例 |
|---|---|---|
| 同じ | 無印だけを書く | SP 16px / PC 16px → `text-[16px]` |
| 差が8px以下 | `md:` にPCの値を書く（`xl:` は書かない） | SP 16px / PC 20px → `text-[16px] md:text-[20px]` |
| 差が8pxより大きい | `md:` に中間の値（SPとPCの平均。小数は切り上げ）、`xl:` にPCの値を書く | SP 28px / PC 48px → `text-[28px] md:text-[38px] xl:text-[48px]` |

```tsx
{/* 見出し：SP 28px / PC 48px → 中間は (28 + 48) ÷ 2 = 38px */}
<h2 className="text-[28px] font-bold leading-[1.4] md:text-[38px] xl:text-[48px]">

{/* 本文：SP 16px / PC 18px → 差が8px以下なので md: にPCの値 */}
<p className="text-[16px] leading-[1.8] md:text-[18px]">

{/* セクションの上下余白：SP 64px / PC 120px → 中間は 92px */}
<section className="py-[64px] md:py-[92px] xl:py-[120px]">

{/* 左右の余白：SP 20px / PC 64px → 中間は 42px */}
<div className="px-[20px] md:px-[42px] xl:px-[64px]">

{/* gap：SP 16px / PC 24px → 差が8px以下なので md: にPCの値 */}
<div className="flex gap-[16px] md:gap-[24px]">
```

- この決め方は、文字サイズ・padding・margin・gap・固定の幅と高さ（`w-[値px]` `h-[値px]` `min-h-[値px]`）・ずらし量（`translate` や負のmargin）に共通で使う
- 最大幅（`max-w-[値px]`）・行間・字間・角丸・線の太さは、中間の値を作らず、`md:` にPCの値を書く
- 中間の値で読みにくい場合（見出しが3行以上になる、列が狭すぎる など）は、`md:` の値を調整してよい。調整した箇所は完了報告に書く
- `lg:` は、レイアウトの切り替え（縦積み → 横並び、カラム数）にだけ使う。サイズの値には使わない
- `clamp()`・`vw`・`calc()` でサイズを変化させる書き方は使わない（作業者によって式が変わるため）

## レイアウトの切り替え

- 縦積み → 横並び、カラム数の変更は `md:` を基本にする
- 768〜1023pxで画像やテキスト列が小さくなり読みにくい場合だけ、`lg:` から切り替える。`lg:` にした箇所は完了報告に書く

## 幅

固定のpxだけで画面全体を組まない。幅は次の方法で決める。

| Figmaの状態 | 書き方 |
|---|---|
| 画面幅いっぱい | `w-full` |
| コンテンツ幅（左右に余白） | `mx-auto w-full max-w-[1280px] px-[20px] md:px-[42px] xl:px-[64px]` |
| 幅が決まっているテキスト列・カード | `w-full max-w-[600px]`（最大幅として書く） |
| 横並びの比率（テキスト 5：画像 7 など） | `grid grid-cols-12` と `col-span-5` / `col-span-7`（`basis-[41.6%]` のような割合の任意値は使わない） |
| 同じ幅のカードの並び | `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3` と `gap-[値px]` |
| アイコン・ロゴ・ボタンなど、どの画面幅でも画面より小さい要素／横スクロールする一覧の中の項目 | `w-[240px]` `w-[48px]`（固定の幅を使ってよいのは、この2つだけ） |

- `w-[1280px]` `min-w-[1000px]` のように、画面幅より大きくなりうる固定幅・最小幅を付けない
- `100vw` は使わず `w-full` を使う（スクロールバーの分だけはみ出すため）
- Flexbox / Gridの子要素でテキストや画像がはみ出す場合は `min-w-0` を付ける

## 高さ

- セクションやテキストを含む要素の高さは固定せず、上下の余白と内容で決める
- 画像・装飾は `aspect-[w/h]` で比率を固定し、幅に応じて高さが決まるようにする
- 高さをpxで指定するのは、アイコン・区切り線・固定ヘッダーなど、高さが必要なものだけにする

## 1280pxを超える画面

背景は外側の `section`、コンテンツは内側の `max-w-[1280px]` に置く（CLAUDE.md セクション7）。

```tsx
<section className="w-full bg-[#f5f5f5] py-[64px] md:py-[92px] xl:py-[120px]">
  <div
    className="
      mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-[20px]
      md:gap-[40px] md:px-[42px]
      lg:flex-row lg:items-center
      xl:gap-[48px] xl:px-[64px]
    "
  >
    {/* テキスト＋画像の横並びは、768〜1023pxで詰まる場合 lg: から横並びにする */}
    ...
  </div>
</section>
```

## 文字サイズの目安

| 種類 | 目安 |
|---|---|
| 本文 | 16px前後。どの画面幅でも14px未満にしない |
| ボタン・ナビゲーション | 14px以上 |
| 注釈・キャプション・コピーライト | 本文より少し小さくてよい。12px程度まで |

- Figmaの値そのものが目安より小さい場合は、基準幅ではFigmaどおりに実装し、視認性の改善案として報告する（CLAUDE.md セクション26）
- 行間は必ず明示する（`line-height: normal` に依存しない）

## Figma の行間・字間・ウェイトの換算

| Figma の値 | 実装 |
|---|---|
| line-height 28px（font-size 16px） | `leading-[1.75]`（28 ÷ 16） |
| line-height 150% | `leading-[1.5]` |
| letter-spacing 5% | `tracking-[0.05em]` |
| letter-spacing 1px（font-size 20px） | `tracking-[0.05em]`（1 ÷ 20） |
| Regular / Medium / Bold | `font-normal` / `font-medium` / `font-bold` |

## テキストの改行の調整

Figmaの改行位置を基準幅で再現したうえで、375 / 390 / 768 / 1024 / 1280 / 1440 / 1920pxのすべてで確認し、読みやすくなるように調整する。

確認すること:

- 1文字〜数文字だけが次の行に落ちていないか
- 単語や文節の途中で折り返していないか（「お問い合わ／せ」「ご予／約」）
- 句読点や助詞だけが行頭に来ていないか
- 見出しの行ごとの長さが極端に偏っていないか

```tsx
{/* 1280px以上でだけ、Figmaの位置で改行する */}
<h2>
  毎日に、ちょうどいい
  <br className="hidden xl:block" />
  一杯を。
</h2>

{/* SPでだけ改行する */}
<p>
  ご予約はお電話または
  <br className="md:hidden" />
  Webから承ります。
</p>

{/* 文節をまとめ、途中で折り返さないようにする（入りきらないときは、まとまりごと次の行へ送られる） */}
<p>
  <span className="inline-block">営業時間 11:00〜20:00</span>
  <span className="inline-block">（最終受付 19:00）</span>
</p>

{/* 見出しの行の長さをそろえる */}
<h2 className="text-balance">季節の素材を使った、手づくりのお菓子</h2>
```

| 方法 | 使いどころ |
|---|---|
| `<br className="hidden xl:block" />` / `<br className="md:hidden" />` | Figmaの改行位置を、その画面幅でだけ再現する |
| `<br />` を削除する | 中間幅で1文字落ちの原因になっている改行 |
| `<span className="inline-block">` | 店名・日付・時間・「ご予約はこちら」など、途中で折り返したくないまとまり |
| `text-balance` | 見出し |
| `text-pretty` | 本文の最終行に1文字だけ残るのを防ぎたい場合（対応していないブラウザでは通常の折り返しになる） |
| `whitespace-nowrap` | 電話番号・短いボタン文言など、短い語句だけ。長い文に使うと横スクロールの原因になる |

- 文章を変えたり、字間を詰めて1行に収めたりしない
- 調整した改行は完了報告に含める

## 横スクロールを出さない

確認は、ブラウザのコンソールで次の式が `true` になるかで行う。

```js
document.body.scrollWidth <= document.documentElement.clientWidth
```

`app/globals.css` で `html` と `body` に `overflow-x: clip` を付けているため、`document.documentElement.scrollWidth` では、はみ出しを検出できない（常に画面幅と同じ値になる）。必ず `document.body.scrollWidth` で確かめる。`false` になった場合は、はみ出している要素を探して元から直す。

原因になりやすいもの:

| 原因 | 対応 |
|---|---|
| 画面幅より大きい固定幅・最小幅 | `w-full max-w-[値px]` に変える |
| Flexbox / Gridの子要素がはみ出す | `min-w-0` を付ける |
| 長い英数字・URL・メールアドレス | `break-words` を付ける |
| 長い文への `whitespace-nowrap` | 外す。必要なら `inline-block` で文節をまとめる |
| 画像が元のサイズのまま表示される | `h-auto w-full` または `max-w-full` を付ける |
| 負のmarginや `translate` で外に出した装飾 | 親に `overflow-x-clip` を付ける（装飾の場合のみ） |
| `100vw` | `w-full` に変える |

- 横スクロールを使うのは、Instagramの投稿一覧やスライダーなど、要素の内側だけとする
- `overflow-hidden` で崩れを隠すだけで、修正済みにしない

## Swiper など、JavaScriptにサイズを渡す場合

画面幅ごとの値は `breakpoints` オプションで指定する。

```tsx
"use client";
import { Swiper, SwiperSlide } from "swiper/react";

<Swiper
  spaceBetween={16}
  slidesPerView={1.2}
  breakpoints={{
    768: { spaceBetween: 24, slidesPerView: 2.5 },
    1280: { spaceBetween: 32, slidesPerView: 3 },
  }}
>
```

`breakpoints` のキーは、Tailwindのブレークポイント（768 / 1024 / 1280）にそろえる。

## 禁止

- 画面幅が固定されていて、横スクロールしないとページ全体が見えない作りにする
- 極端に小さな文字にする／画面幅に比例して文字が読めないサイズまで縮む作りにする
- Tailwind標準のサイズクラス（`text-sm` `p-4` `gap-6` など）でサイズを書く
- `clamp()`・`vw`・`calc()` でサイズを変化させる／サイズの値に `lg:` を使う
- 基準幅（390px / 1280px）でFigmaと一致しない値を、感覚で書く
- テキストを含む要素やセクションに固定の高さを付ける
