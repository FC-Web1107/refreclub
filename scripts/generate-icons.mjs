#!/usr/bin/env node
/*
  ファビコン・OGP 画像の生成（CLAUDE.md セクション28）

  ロゴ（シンボル部分）の画像から、Next.js のファイル規約に沿ったアイコンを app/ に書き出す。
  app/ に置くだけで <link rel="icon"> などが自動で出力される（layout.tsx への記述は不要）。

  使い方:
    npm run generate:icons -- public/common/logo-mark.svg
    npm run generate:icons -- public/common/logo-mark.png --bg=#ffffff
    npm run generate:icons -- public/common/logo-mark.svg --og=public/main/fv/main-visual-pc.webp

  出力:
    app/favicon.ico      16 / 32 / 48px
    app/icon.png         512 x 512px
    app/apple-icon.png   180 x 180px（透過不可のため背景色で塗る）
    app/opengraph-image.jpg  1200 x 630px（--og を指定したときだけ）

  オプション:
    --bg=#rrggbb   apple-icon の背景色（既定 #ffffff）。favicon / icon は透過のまま
    --og=<画像>    OGP 画像の元にする画像（中央を 1200x630 で切り出す）
*/
import { promises as fs } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const APP_DIR = path.join(process.cwd(), "app");
const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };

function parseArgs(argv) {
  const options = { source: null, background: "#ffffff", og: null };

  for (const arg of argv) {
    if (arg.startsWith("--bg=")) options.background = arg.slice("--bg=".length);
    else if (arg.startsWith("--og=")) options.og = arg.slice("--og=".length);
    else if (arg.startsWith("--")) throw new Error(`不明なオプションです: ${arg}`);
    else options.source = arg;
  }

  if (!options.source && !options.og) {
    throw new Error("元にする画像を指定してください（例: npm run generate:icons -- public/common/logo-mark.svg）");
  }
  return options;
}

/**
 * 正方形の PNG を作る。SVG は高い解像度で読み込み、拡大時のぼやけを防ぐ。
 * background を省略すると透過のまま、色を渡すとその色で塗りつぶす
 */
function squarePng(source, size, background) {
  const image = sharp(source, { density: 300 }).resize(size, size, {
    fit: "contain",
    background: background ?? TRANSPARENT,
  });

  return (background ? image.flatten({ background }) : image).png({ compressionLevel: 9 }).toBuffer();
}

/** PNG を格納した ICO ファイルを組み立てる（ICO は PNG データをそのまま持てる） */
function buildIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);

  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size, 0);
    entry.writeUInt8(size, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });

  return Buffer.concat([header, ...entries, ...images.map(({ data }) => data)]);
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  await fs.mkdir(APP_DIR, { recursive: true });

  if (options.source) {
    const metadata = await sharp(options.source).metadata();
    if (metadata.format !== "svg" && Math.min(metadata.width, metadata.height) < 512) {
      console.warn(
        `注意: 元画像が ${metadata.width}x${metadata.height}px です。512px 以上（または SVG）を推奨します。`,
      );
    }

    const icoImages = [];
    for (const size of [16, 32, 48]) {
      icoImages.push({ size, data: await squarePng(options.source, size) });
    }
    await fs.writeFile(path.join(APP_DIR, "favicon.ico"), buildIco(icoImages));
    await fs.writeFile(path.join(APP_DIR, "icon.png"), await squarePng(options.source, 512));
    await fs.writeFile(
      path.join(APP_DIR, "apple-icon.png"),
      await squarePng(options.source, 180, options.background),
    );

    console.log("生成: app/favicon.ico / app/icon.png / app/apple-icon.png");
  }

  if (options.og) {
    const data = await sharp(options.og)
      .rotate()
      .resize(1200, 630, { fit: "cover", position: "centre" })
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer();
    await fs.writeFile(path.join(APP_DIR, "opengraph-image.jpg"), data);
    console.log(`生成: app/opengraph-image.jpg（${Math.round(data.length / 1024)}KB）`);
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
