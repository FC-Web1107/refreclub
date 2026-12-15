# HP制作テンプレート（Figma → Next.js）

Figma で作成された Web デザインを、Next.js + React + TypeScript + Tailwind CSS で忠実に再現し、どの画面幅でも読みやすく、来店・予約・購入につながる品質に仕上げるためのテンプレートです。
Claude Code が自動で読み込む制作ルール [`CLAUDE.md`](./CLAUDE.md) と、その詳細ガイド（`.claude/skills/`）を中核にしています。

## このテンプレートについて

このリポジトリは GitHub Template Repository として公開されています。新しいプロジェクトを開始する際に、このテンプレートを使用してリポジトリを作成できます。

### Template Repository から作成する方法

1. このリポジトリのページで「Use this template」ボタンをクリック
2. 新しいリポジトリ名を入力
3. 「Create repository from template」をクリック

### ZIP でダウンロード・フォルダをコピーして使う場合

ZIP でダウンロードしたフォルダや、コピーしたフォルダには、Git の管理情報（`.git`）がありません。案件のフォルダを作ったら、**エディタで開く前に、そのフォルダで次を実行します**。

```bash
git init -b main
```

- 実行しないと、上の階層にあるリポジトリ（ホームフォルダなど）の一部として扱われ、ソース管理に無関係なファイルが大量に表示されることがある
- フォルダをコピーするときは、隠しファイル（`.gitignore`・`.claude/`）も一緒にコピーする。Finder で中身だけを選んでコピーすると、隠しファイルが抜ける（`.gitignore` がないと、`node_modules` が変更として表示される）

### 案件の GitHub リポジトリと紐づける

コピーしたフォルダは、テンプレートのリポジトリとはつながっていません。案件ごとに GitHub で空のリポジトリを作り（README や `.gitignore` を追加しない）、案件のフォルダで次を実行して紐づけます。

```bash
git add -A
```

```bash
git commit -m "初稿"
```

```bash
git remote add origin https://github.com/組織名/案件のリポジトリ名.git
```

```bash
git push -u origin main
```

- 紐づけ先は `git remote -v` で確認できる。**テンプレートのリポジトリ（`template.git`）が表示された場合は、そのままプッシュしない**（テンプレートを書き換えてしまう）。`git remote set-url origin 案件のリポジトリのURL` で付け替える
- コピー元のフォルダには `.git` を入れない（入れると、コピーしたすべての案件がテンプレートのリポジトリにつながる）

### ソース管理に 1 万件以上の変更が表示される場合

次の順に確認します。

1. 案件のフォルダで `git rev-parse --show-toplevel` を実行する。案件のフォルダではなく上の階層（`/Users/ユーザー名` など）が表示されたら、上の階層がリポジトリになっている。案件のフォルダで `git init` を実行する。上の階層の `.git` が不要なものであれば、削除または別名に変更する
2. 案件のフォルダに `.gitignore` があるか確認する（`ls -a`）。ない場合は、テンプレートからコピーする

## 技術スタック

- **Next.js 16**（App Router）
- **React 19**
- **TypeScript**
- **Tailwind CSS v3**
- **shadcn/ui**
- **react-icons**
- **Framer Motion**（アニメーションに使用）
- **Swiper**

## セットアップ

1. 依存関係のインストール:
```bash
npm install
```

2. 開発サーバーの起動:
```bash
npm run dev
```

3. ブラウザでターミナルに表示された Local URL（通常 [http://localhost:3000](http://localhost:3000)）を開く

## 案件開始時にやること

1. `app/layout.tsx` のフォントを Figma で使用されているフォント・ウェイトに差し替える（`tailwind.config.ts` の `fontFamily.sans` も合わせる）
2. `lib/site-config.ts` にサイト名・タイトル・ディスクリプション・本番 URL を設定し、`npm run generate:icons` でファビコン・OGP 画像を生成する（CLAUDE.md セクション28）
3. `lib/use-instagram-feed.ts` の `DEFAULT_INSTAGRAM_API_URL` に案件の URL を設定する（Instagram 連携がある場合。初期値は空で、空の間は「投稿なし」の表示になる）
4. `components/sections/` のサンプルセクションを、Figma のセクション構成に合わせて作り変える
5. `app/page.tsx` のセクションの並びを Figma に合わせる

## 制作ルール（CLAUDE.md）の概要

このテンプレートは複数の作業者が使い、ほかの作業者が作ったサイトを引き継ぐことがあります。誰が作業しても同じ構成・同じ書き方になるよう、書き方が決められている箇所は一つの方法に統一しています。

### 通常制作の流れ

「実装して」と頼むと、Claude Code は次の順で進めます（CLAUDE.md セクション0）。

| 順 | 行うこと | コードの変更 |
|---|---|---|
| 1 | Figma のデザインを忠実に再現する（390px / 1280px） | する |
| 2 | レスポンシブに対応し、テキストの改行を調整する | する |
| 3 | 参考サイトの動きを確認し、アニメーションを付ける | する（Claude の判断で付ける） |
| 4 | メタ情報を設定し、画像の圧縮を最終確認する（画像そのものは、書き出すたびに圧縮する） | する |
| 5 | 表示・操作・lint・build を検証する | 不具合は直す |
| 6 | 専門家の観点で品質を審査する | ルール違反・不具合は直す。構成やデザインが変わるものは提案 |
| 7 | ブラッシュアップを提案する（視認性・可読性が上がるもの。必須ではない） | しない |
| 8 | 完了報告 | — |

デザインそのものを変える改善は、実装せずに提案します。反映するのは、番号などで指定した案だけです。

### 前提：2つの基準幅

- **PC デザイン = 幅1280px / SP デザイン = 幅390px** の2枚を基準にする
- `md`（768px）未満は SP デザイン、以上は PC デザインのレイアウトを基準にし、幅1280px で PC デザインの数値と一致させる
- デザインを共有するとき（Figma・画像・PDF いずれも）に **PC 用か SP 用かを明示する運用**。明示がない場合、AI は推測せず必ず確認する
- 数値・素材は Figma MCP（`get_design_context` / `download_assets` 等）から取得し、目測で決めない

### サイズ指定とレスポンシブ

次の4つを満たすように組みます。作業者が変わっても同じコードになるよう、書き方は一つに統一しています（CLAUDE.md セクション5・6）。

| 条件 | 内容 |
|---|---|
| 基準幅で一致する | 幅390px で SP デザイン、幅1280px で PC デザインの数値と一致する |
| 画面幅に収まる | どの画面幅でも、横スクロールなしでページ全体が見える（画面幅が固定された作りにしない） |
| 文字が読める | 本文は 14px 以上（基本は 16px 前後）。注釈は 12px 程度まで |
| 広げすぎない | 1280px を超える画面で、通常コンテンツを拡大し続けない |

```tsx
<section className="w-full py-[64px] md:py-[92px] xl:py-[120px]">
  <div className="mx-auto w-full max-w-[1280px] px-[20px] md:px-[42px] xl:px-[64px]">
    {/* 無印 = SP の値 / xl: = PC の値 / md: = SP と PC の平均 */}
    <h2 className="text-[28px] font-bold leading-[1.4] md:text-[38px] xl:text-[48px]">見出し</h2>
  </div>
</section>
```

- Figma の px 値を Tailwind の任意値でそのまま書く（`text-lg` `p-4` などの標準のサイズクラスは使わない）
- `md:` の値は、SP と PC の差が 8px 以下なら PC の値、8px より大きければ SP と PC の平均にする
- `clamp()`・`vw`・`calc()` でサイズを変化させる書き方は使わない
- `className` の並び順と行の分け方も統一している（CLAUDE.md セクション16）
- 標準のサイズクラス・`clamp()` などの禁止事項は、`npm run lint` がエラーとして知らせる（並び順と `md:` の値は、目で確認する）
- shadcn/ui で追加したコンポーネントは、生成されたままの書き方でよい（追加したら `eslint.config.mjs` の `SHADCN_GENERATED_FILES` にパスを足す）
- 幅は `w-full` と `max-w-[値px]`、Flexbox / Grid の比率で決め、固定の px だけで画面全体を組まない
- **テキストの改行は、すべての確認幅で調整する**（1 文字落ち・文節の途中での折り返しをなくす）
- 横並びが 768〜1023px で詰まる場合は `lg:` から横並びにし、タブレット幅は縦積みにしてよい
- 1280px を超える画面は「外側 `section`（背景）＋内側 `max-w-[1280px]`（コンテンツ）」の二層構造で、背景だけ画面端まで広げる
- レイアウトは Flexbox / Grid で組み、重ね表示は Grid の同一セル配置を第一候補にする

### フォント

- Google Fonts を `next/font/google` から `app/layout.tsx` にインポートして使う

### アニメーション

- 指示がなくても、Claude の判断で付ける。参考サイトの中から、Figma のデザインの雰囲気に近いサイトの動きを確認し、デザインに合わせて取り入れる
- 違う場合は「弱めて」「外して」「〇〇のような動きに」と指示する
- `transform` / `opacity` 中心、`prefers-reduced-motion` 対応、ファーストビューの表示を遅らせない
- テキストのフェードインには、同梱の `FadeIn`（`components/ui/fade-in.tsx`）を使う

### 参考サイト

アニメーション・ブラッシュアップの提案・品質審査では、次のギャラリーから Figma のデザインに沿ったサイトを実際に開いて確認します（CLAUDE.md セクション29）。

responsive-jp.com / 81-web.com / io3000.com / maneru-design-lab.net / webdesignclip.com / muuuuu.org / sankoudesign.com / jp.pinterest.com

### 専門家の観点での品質審査

実装後、6 つの分野の専門家の観点で一人ずつ審査します（CLAUDE.md セクション30、`.claude/skills/expert-quality-review/`）。

| 専門家 | 主に見ること |
|---|---|
| 業種別の集客・検索意図 | 検索して訪れた人が最も欲しい情報が、ページ上部で得られるか。構成が業種に合っているか |
| UI/UX・モバイル操作 | SP での押しやすさ、フローティングボタン、ナビゲーション |
| マーケティング・導線 | 行動ボタンまでの流れ、行動をためらう理由への答え |
| 消費者心理 | 第一印象、安心できる材料、選びやすさ、不安の解消 |
| 文章・編集 | 店舗の魅力が具体的に伝わるか、誤字脱字、表記のゆれ |
| 表示速度・技術・アクセシビリティ | 画像、表示のずれ、メタ情報、コントラスト、キーボード操作 |

- 「店舗紹介 → 想い → サービス」のような決まった型を正解にせず、業種と、検索して訪れる人が知りたいことから判断する
- 審査のたびに、同じ業種の今のサイトを実際に確認する
- 口コミ・実績・残り枠などを創作して信頼感や緊急性を作る提案はしない

### Instagram 連携

- `lib/use-instagram-feed.ts` の `useInstagramFeed` で投稿を取得する
- **SP では横スクロール表示**、PC では Figma のレイアウトに従う
- サンプル実装は `components/sections/instagram-section.tsx`

### 素材の扱い

- 画像・イラスト・ロゴは **Figma のものを使用する**。優先順位は、Figma から書き出した素材 → 支給された正式素材 → `/no-image.png`
- `public/no-image.png` は「唯一の共通プレースホルダー」。これ以外の代替画像の作成・複製は禁止
- AI 生成画像・Web 検索画像・推測でのトレースは禁止（クライアントの修正要望がある案件で、仮画像の生成を明示的に指示した場合だけ、Google ImageFX の仮画像を使える）
- Figma からは PNG（または JPG）で書き出し、`npm run optimize:images` で WebP に変換する
- 直線・波線・曲線は画像にせず、CSS（border 等）またはインライン SVG で再現する
- 画像は `public/main/セクション名/`（トップ）、`public/サブページ名/セクション名/`（下層）、`public/common/`（共通）で管理する
- `public/common/` に Instagram / LINE のアイコンを同梱している

### 保守性の規約

- ページはセクション単位でコンポーネント化し、`app/page.tsx` はセクションを並べるだけにする
- ファイル名・ディレクトリ名は小文字ケバブケース（コンポーネント識別子は PascalCase）
- 内部リンクは必ず `next/link` の `Link` を使用する
- `any` 禁止・不要な `"use client"` 禁止・不要なライブラリ追加禁止

### 検証と報告

- **375 / 390 / 768 / 1024 / 1280 / 1440 / 1920px** の7幅で確認し、特に 390px と 1280px は Figma のスクリーンショットと並べて比較する
- 横スクロールは、ブラウザのコンソールで `document.body.scrollWidth <= document.documentElement.clientWidth` が `true` になるかで確かめる
- すべての幅で、横スクロールがないこと・改行が読みやすいこと・文字が小さすぎないことを確認する
- `npm run lint` / `npm run build` をエラーなしで通す
- 完了時は「no-image 使用箇所・仮文言・付けたアニメーション・調整した改行・品質審査の結果・ブラッシュアップの提案」などを必ず報告させるフォーマットを定義している

### 画像の圧縮とメタ情報

- `public` に置く画像は、コードに組み込む前に必ず圧縮する（CLAUDE.md セクション27）

```bash
npm run optimize:images              # 確認だけ（変更しない）
npm run optimize:images -- --write   # WebP に変換・縮小。元画像は .image-originals/ に退避
```

- タイトル・ディスクリプション・ファビコン・OGP 画像は、案件資料 → クライアントの既存サイト → 実装するページの内容の順で情報を取得して設定する（CLAUDE.md セクション28）

```bash
npm run generate:icons -- public/common/logo-mark.svg                 # ファビコン一式を app/ に生成
npm run generate:icons -- --og=public/main/fv/main-visual-pc.webp     # OGP 画像（1200x630）を生成
```

### Claude Code への頼み方

| 頼み方 | Claude Code の動き |
|---|---|
| 「実装して」「Figma どおりに作って」 | 通常制作の流れ（上の 1〜8）をすべて行う |
| 「案の 1・3・5 を反映して」 | 指定した案だけを実装する |
| 「おまかせで反映して」「ブラッシュアップして実装して」 | 案の一覧を示したうえで、見た目の調整（区分 A）の案だけを実装する。構成の変更（区分 B）は実装しない |
| 「ブラッシュアップ案を出して」 | 参考サイトを確認し、視認性・可読性が上がる案を表で出す（コードは変更しない） |
| 「アニメーションを弱めて」「外して」「〇〇のように」 | 指示どおりに調整する |
| 「公開前にチェックして」「品質を点検して」 | 専門家の観点で審査し、すぐ直せるものは直して残りを提案する |
| 「クライアントから修正要望が来た」 | 明確な修正指示は反映し、それ以外の改善は案として出す |

セクションの追加・削除・順序変更、ファーストビューの刷新、配色・書体の変更、新しいライブラリの追加は、提案だけにとどめ、指示があった場合にだけ行います。

### 補助スキル（.claude/skills/）

作業フェーズ別の詳細ガイドを配置しています。CLAUDE.md と矛盾する場合は CLAUDE.md を優先します。

| スキル | 内容 |
|---|---|
| `responsive-layout` | サイズの書き方・ブレークポイントごとの値・幅の決め方・改行の調整・横スクロールの防止 |
| `component-structure` | ディレクトリ構成・セクション命名 |
| `code-conventions` | className の並び順・コメント・配列データ管理 |
| `images-and-accessibility` | 画像パス・`next/image`・alt・テキスト・アクセシビリティ |
| `verification-checklist` | 画面幅チェック・禁止事項・最終チェック・報告フォーマット |
| `expert-quality-review` | 専門家 6 分野の観点での品質審査・業種ごとの目安・フローティングボタン |
| `figma-brushup-implementation` | クライアントの修正要望・Figma／PDF をもとにした改善の提案と実装の手順 |

## プロジェクト構造

```
.
├── CLAUDE.md                     # 制作ルール（Claude Code が自動で読み込む）
├── .claude/
│   └── skills/                   # 作業別の詳細ガイド
├── app/
│   ├── layout.tsx                # ルートレイアウト（next/font でフォント読み込み・メタ情報の出力）
│   ├── page.tsx                  # トップページ（セクションを並べるだけ）
│   └── globals.css               # グローバルスタイル（リセット・shadcn/ui のトークン）
├── components/
│   ├── sections/                 # セクションコンポーネント（サンプル3つを同梱）
│   │   ├── fv-section.tsx
│   │   ├── feature-section.tsx
│   │   └── instagram-section.tsx
│   └── ui/
│       └── fade-in.tsx           # フェードイン
├── lib/
│   ├── motion.ts                 # アニメーションの定数（時間・イージング・移動量）
│   ├── site-config.ts            # サイト名・タイトル・ディスクリプション・本番 URL
│   ├── use-instagram-feed.ts     # Instagram 連携フック
│   └── utils.ts                  # cn()
├── public/
│   ├── common/                   # 共通素材（instagram-icon.webp / line-icon.webp）
│   └── no-image.png              # 共通プレースホルダー（唯一の代替画像）
├── scripts/
│   ├── optimize-images.mjs       # 画像の圧縮（npm run optimize:images）
│   └── generate-icons.mjs        # ファビコン・OGP 画像の生成（npm run generate:icons）
├── components.json               # shadcn/ui 設定
├── tailwind.config.ts            # Tailwind CSS 設定
└── tsconfig.json                 # TypeScript 設定
```

## 使用方法

### shadcn/ui コンポーネントの追加

```bash
npx shadcn-ui@latest add [component-name]
```

### react-icons の使用

```tsx
import { FiHeart } from "react-icons/fi"

<FiHeart className="h-[16px] w-[16px]" />
```

## ビルド

```bash
npm run build
npm start
```
