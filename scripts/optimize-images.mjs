#!/usr/bin/env node
/*
  画像の圧縮・最適化（CLAUDE.md セクション27）

  public/ 配下の JPG / PNG を WebP に変換し、大きすぎる画像を縮小する。
  既に WebP の画像は、幅が上限を超える場合だけ縮小する（再圧縮の繰り返しによる劣化を避けるため）。

  使い方:
    npm run optimize:images                              … 確認だけ（ファイルは変更しない）
    npm run optimize:images -- --write                   … 変換して保存する
    npm run optimize:images -- public/main/service --max-width=800 --write
                                                         … 対象と最大幅を指定（カード画像など）

  オプション:
    --write          実際に変換する。元画像は .image-originals/ に退避する（Git 管理外）
    --max-width=N    最大幅（px）。省略時は通常 2560（PC 1280px の 2 倍）、
                     ファイル名が -sp で終わる画像は 1200（SP 390px の約 3 倍）
    --quality=N      WebP の品質（既定 80）

  対象外: no-image.png（唯一の共通代替画像）／SVG・GIF・AVIF／app/ 配下のアイコン・OGP 画像
*/
import { promises as fs } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const BACKUP_DIR = ".image-originals";

const DEFAULT_MAX_WIDTH = 2560;
const SP_MAX_WIDTH = 1200;
/** これを超えるファイルは「要確認」として表示する（目安は CLAUDE.md セクション27） */
const WARN_BYTES = 400 * 1024;

const CONVERT_EXTENSIONS = new Set([".jpg", ".jpeg", ".png"]);
const RESIZE_ONLY_EXTENSIONS = new Set([".webp"]);
const SKIP_FILES = new Set(["no-image.png"]);

function parseArgs(argv) {
  const options = { write: false, maxWidth: null, quality: 80, targets: [] };

  for (const arg of argv) {
    if (arg === "--write") options.write = true;
    else if (arg.startsWith("--max-width=")) options.maxWidth = Number(arg.split("=")[1]);
    else if (arg.startsWith("--quality=")) options.quality = Number(arg.split("=")[1]);
    else if (arg.startsWith("--")) throw new Error(`不明なオプションです: ${arg}`);
    else options.targets.push(arg);
  }

  if (options.maxWidth !== null && !(options.maxWidth > 0)) {
    throw new Error("--max-width には正の数値を指定してください");
  }
  if (!(options.quality >= 1 && options.quality <= 100)) {
    throw new Error("--quality には 1〜100 を指定してください");
  }
  if (options.targets.length === 0) options.targets.push("public");

  return options;
}

async function collectFiles(target) {
  const stat = await fs.stat(target);
  if (stat.isFile()) return [target];

  const entries = await fs.readdir(target, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;
    const fullPath = path.join(target, entry.name);
    if (entry.isDirectory()) files.push(...(await collectFiles(fullPath)));
    else files.push(fullPath);
  }
  return files;
}

function formatBytes(bytes) {
  return bytes >= 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(2)}MB`
    : `${Math.round(bytes / 1024)}KB`;
}

/** public/main/fv/a.png → /main/fv/a.png（コードの src と同じ書き方） */
function toSrc(filePath) {
  const relative = path.relative(path.join(ROOT, "public"), path.resolve(filePath));
  return relative.startsWith("..") ? filePath : `/${relative.split(path.sep).join("/")}`;
}

/** 退避先に同名ファイルがある場合は、上書きせず -2, -3… を付けた別名にする */
async function availablePath(filePath) {
  const extension = path.extname(filePath);
  const base = filePath.slice(0, -extension.length);

  for (let index = 1; ; index += 1) {
    const candidate = index === 1 ? filePath : `${base}-${index}${extension}`;
    const exists = await fs.stat(candidate).then(() => true, () => false);
    if (!exists) return candidate;
  }
}

async function processFile(filePath, options) {
  const extension = path.extname(filePath).toLowerCase();
  const baseName = path.basename(filePath);
  const isConvert = CONVERT_EXTENSIONS.has(extension);

  if (SKIP_FILES.has(baseName)) return null;
  if (!isConvert && !RESIZE_ONLY_EXTENSIONS.has(extension)) return null;

  const original = await fs.readFile(filePath);
  // EXIF の向きを反映した実際の表示サイズで判定する
  const { info: sourceInfo } = await sharp(original).rotate().toBuffer({ resolveWithObject: true });
  const isSp = /-sp$/.test(path.basename(filePath, extension));
  const maxWidth = options.maxWidth ?? (isSp ? SP_MAX_WIDTH : DEFAULT_MAX_WIDTH);
  const needsResize = sourceInfo.width > maxWidth;

  const result = {
    filePath,
    outputPath: filePath,
    before: { bytes: original.length, width: sourceInfo.width, height: sourceInfo.height },
    after: null,
    status: "OK",
  };

  if (!isConvert && !needsResize) {
    if (original.length > WARN_BYTES) result.status = "要確認（サイズ大）";
    return result;
  }

  // メタデータ（EXIF・位置情報）は sharp の既定動作で削除される
  const { data, info } = await sharp(original)
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: options.quality, alphaQuality: 100, effort: 6 })
    .toBuffer({ resolveWithObject: true });

  // 小さな PNG などで、変換してもサイズが減らない場合は元のまま使う
  if (isConvert && !needsResize && data.length >= original.length) {
    result.status = "維持（変換しても小さくならない）";
    return result;
  }

  result.outputPath = filePath.slice(0, -extension.length) + ".webp";
  result.after = { bytes: data.length, width: info.width, height: info.height };
  result.status = options.write ? "変換済み" : "未圧縮";
  if (data.length > WARN_BYTES) result.status += "・要確認（サイズ大）";

  if (!options.write) return result;

  if (result.outputPath !== filePath) {
    const exists = await fs.stat(result.outputPath).then(() => true, () => false);
    if (exists) {
      result.after = null;
      result.outputPath = filePath;
      result.status = "スキップ（同名の .webp が既にある）";
      return result;
    }
  }

  // 元画像は public の外へ退避する（公開物に含めない・やり直せるようにする）
  const backupPath = await availablePath(
    path.join(ROOT, BACKUP_DIR, path.relative(ROOT, path.resolve(filePath))),
  );
  await fs.mkdir(path.dirname(backupPath), { recursive: true });
  await fs.rename(filePath, backupPath);
  await fs.writeFile(result.outputPath, data);

  return result;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));

  const files = [];
  for (const target of options.targets) files.push(...(await collectFiles(target)));
  files.sort();

  const results = [];
  for (const file of files) {
    const result = await processFile(file, options);
    if (result) results.push(result);
  }

  if (results.length === 0) {
    console.log("対象の画像がありません。");
    return;
  }

  let beforeTotal = 0;
  let afterTotal = 0;
  const renamed = [];

  for (const result of results) {
    const { before, after } = result;
    beforeTotal += before.bytes;
    afterTotal += (after ?? before).bytes;

    const beforeText = `${before.width}x${before.height} ${formatBytes(before.bytes)}`;
    const afterText = after ? ` → ${after.width}x${after.height} ${formatBytes(after.bytes)}` : "";
    console.log(`[${result.status}] ${result.filePath}  ${beforeText}${afterText}`);

    if (after && result.outputPath !== result.filePath) {
      renamed.push(`${toSrc(result.filePath)} → ${toSrc(result.outputPath)}`);
    }
  }

  const pending = results.filter((result) => result.status.startsWith("未圧縮")).length;
  console.log("");
  console.log(`合計: ${formatBytes(beforeTotal)} → ${formatBytes(afterTotal)}（${results.length} 件）`);

  if (options.write) {
    if (renamed.length > 0) {
      console.log("");
      console.log("拡張子が変わった画像（コード内の src を更新する）:");
      for (const line of renamed) console.log(`  ${line}`);
      console.log(`元画像は ${BACKUP_DIR}/ に退避しました。`);
    }
  } else if (pending > 0) {
    console.log(`未圧縮: ${pending} 件。--write を付けて実行すると変換します。`);
  } else {
    console.log("未圧縮の画像はありません。");
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
