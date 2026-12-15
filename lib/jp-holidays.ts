/*
  日本の祝日（内閣府「国民の祝日」の決まりを計算で求める。2007年以降の振替休日・国民の休日を含む）
  - 固定日・ハッピーマンデー・春分／秋分（1980〜2099年の近似式）
  - 振替休日：祝日が日曜なら、その後の最初の祝日でない日
  - 国民の休日：前後が祝日の平日
  ※ 臨時の祝日の移動（2020・2021年の五輪特措法など）は扱わない。
*/

const nthMonday = (y: number, m: number, n: number) => {
  const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  return 1 + ((8 - first) % 7) + 7 * (n - 1);
};
const spring = (y: number) => Math.floor(20.8431 + 0.242194 * (y - 1980) - Math.floor((y - 1980) / 4));
const autumn = (y: number) => Math.floor(23.2488 + 0.242194 * (y - 1980) - Math.floor((y - 1980) / 4));

function isBaseHoliday(y: number, m: number, d: number): boolean {
  const md = m * 100 + d;
  if ([101, 211, 223, 429, 503, 504, 505, 811, 1103, 1123].includes(md)) return true;
  if (m === 1 && d === nthMonday(y, 1, 2)) return true; // 成人の日
  if (m === 7 && d === nthMonday(y, 7, 3)) return true; // 海の日
  if (m === 9 && d === nthMonday(y, 9, 3)) return true; // 敬老の日
  if (m === 10 && d === nthMonday(y, 10, 2)) return true; // スポーツの日
  if (m === 3 && d === spring(y)) return true; // 春分の日
  if (m === 9 && d === autumn(y)) return true; // 秋分の日
  return false;
}

const shift = (y: number, m: number, d: number, n: number) => {
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate(), t.getUTCDay()] as const;
};

export function isJapaneseHoliday(y: number, m: number, d: number): boolean {
  if (isBaseHoliday(y, m, d)) return true;
  // 振替休日
  for (let i = 1; i <= 7; i++) {
    const [py, pm, pd, pw] = shift(y, m, d, -i);
    if (!isBaseHoliday(py, pm, pd)) break;
    if (pw === 0) return true;
  }
  // 国民の休日（日曜を除く）
  const [, , , w] = shift(y, m, d, 0);
  if (w !== 0) {
    const [ay, am, ad] = shift(y, m, d, -1);
    const [by, bm, bd] = shift(y, m, d, 1);
    if (isBaseHoliday(ay, am, ad) && isBaseHoliday(by, bm, bd)) return true;
  }
  return false;
}

/** 日本時間の今日：曜日（0=日曜）と祝日かどうか */
export function todayInTokyo(now = new Date()) {
  const p = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", year: "numeric", month: "numeric", day: "numeric", weekday: "short" }).formatToParts(now);
  const get = (t: string) => p.find((x) => x.type === t)?.value ?? "";
  const y = Number(get("year"));
  const m = Number(get("month"));
  const d = Number(get("day"));
  const dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { y, m, d, dow, holiday: isJapaneseHoliday(y, m, d) };
}
