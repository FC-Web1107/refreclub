"use client";

import { useSyncExternalStore } from "react";
import { todayInTokyo } from "@/lib/jp-holidays";
import { content, tx } from "@/lib/content";
import { cn } from "@/lib/utils";

/*
  営業時間の表。今日にあたる行を強調する
  - 「本日営業中」は臨時休業を知りようがないため出さない（今日の行を示すだけ）
  - 祝日は「祝日」の行（dow: 7）を強調する。日本の祝日は lib/jp-holidays.ts で判定
  - サーバーで書き出すときは今日が分からないので強調なし（ブラウザで表示されてから付く）
*/

const subscribe = () => () => {};
const getToday = () => {
  const t = todayInTokyo();
  return t.holiday ? 7 : t.dow;
};
const getServerToday = () => null;

export function HoursTable() {
  const { store, labels } = content;
  const today = useSyncExternalStore(subscribe, getToday, getServerToday);

  return (
    <table className="w-full border-collapse" data-task="hours">
      <caption className="sr-only">{labels.hoursTitle}</caption>
      <tbody>
        {store.hours.map((row) => {
          const isToday = today !== null && row.dow.includes(today);
          return (
            <tr key={row.day.t} className={cn("border-b border-line", isToday && "bg-cream")}>
              <th scope="row" className="py-[12px] pl-[12px] text-left text-[15px] font-normal tracking-[0.08em]">
                {tx(row.day)}
                {isToday && (
                  <span className="ml-[8px] inline-block bg-gold-deep px-[6px] py-[1px] align-middle text-[11px] tracking-[0.06em] text-white">
                    {labels.today}
                  </span>
                )}
              </th>
              <td className="py-[12px] pr-[12px] text-right font-latin text-[20px] leading-[1.2] tracking-[0.04em] lining-nums tabular-nums">
                {tx(row.time)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
