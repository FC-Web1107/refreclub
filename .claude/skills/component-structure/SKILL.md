---
name: component-structure
description: HP制作テンプレートのセクションコンポーネント構成・命名ルール。新しいセクションを追加する時やapp/page.tsxを組む時に読み込む。
---

# コンポーネント構成 詳細ガイド

CLAUDE.md セクション16・17の詳細。矛盾がある場合は CLAUDE.md を優先する。

## ディレクトリ構成

```txt
app/
  layout.tsx            ← フォント読み込み・metadata
  page.tsx              ← セクションを並べるだけ
  globals.css

components/
  layout/
    site-header.tsx
    site-footer.tsx
    floating-cta.tsx    ← 画面に固定する行動ボタン（Figma にある場合、または追加を指示された場合）
  sections/             ← セクション単位のコンポーネント
    fv-section.tsx
    concept-section.tsx
    feature-section.tsx
    instagram-section.tsx
    contact-section.tsx
  ui/                   ← 複数セクションで使う共通 UI
    fade-in.tsx         ← フェードイン（テンプレート同梱）
    primary-button.tsx
    section-heading.tsx

lib/
  motion.ts             ← アニメーションの時間・イージング・移動量の定数
  site-config.ts        ← サイト名・タイトル・ディスクリプション・本番 URL
  use-instagram-feed.ts ← Instagram 連携フック
  utils.ts              ← cn()
```

`app/page.tsx` では、各セクションコンポーネントを読み込んで並べるだけにする。

```tsx
import { FvSection } from "@/components/sections/fv-section";
import { ConceptSection } from "@/components/sections/concept-section";

export default function Home() {
  return (
    <main className="w-full">
      <FvSection />
      <ConceptSection />
    </main>
  );
}
```

## ルール

- 1つのファイルに全セクションをまとめない
- 同一セクション内だけで使う小さな要素は、そのセクションファイル内にまとめて構わない
- 1つのコンポーネントに複数セクションの責務を持たせない
- 入れ子が深くなりすぎる場合は、小さな内部コンポーネントに分ける
- 同じ UI が複数のセクションで使われる場合は `components/ui/` に共通化する
- props の型を必ず定義する／`any` は使用しない
- `"use client"` はイベント処理・ブラウザ API・状態管理・フック（`useInstagramFeed` など）・Swiper が必要な場合のみ付ける。`FadeIn` を使うだけなら不要
- 既存コードがある場合は、構成を確認してから変更する。既存の意図が分からないコードを安易に削除しない

## セクション命名

ファイル名は `セクション名-section.tsx`（小文字ケバブケース）、識別子は `〇〇Section`（PascalCase）。
セクション名は、画像フォルダ名（`public/main/セクション名/`）と一致させる。

| ファイル名 | 識別子 | 画像フォルダ |
|---|---|---|
| `fv-section.tsx` | `FvSection` | `public/main/fv/` |
| `concept-section.tsx` | `ConceptSection` | `public/main/concept/` |
| `feature-section.tsx` | `FeatureSection` | `public/main/feature/` |
| `instagram-section.tsx` | `InstagramSection` | （投稿画像は外部参照。アイコンは `public/common/instagram-icon.webp`） |

内容が分かる英語名で統一する。

```txt
fv / intro / concept / about / problem / feature / reason / service / menu
flow / voice / faq / access / instagram / cta / contact
```

Figma のセクション名が日本語の場合も、上記のような英語名に置き換える（例：「私たちの強み」→ `feature` または `reason`）。
