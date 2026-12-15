import { PiCalendarCheck, PiPhone } from "react-icons/pi";
import { content, tx } from "@/lib/content";
import { cn } from "@/lib/utils";

/*
  予約ボタン（ネット予約・電話）
  - どのセクションでも同じ名前・同じ見た目にそろえる
  - ネット予約はホットペッパービューティー（外部・別タブ）、電話は tel:
*/

type ReserveButtonsProps = {
  className?: string;
};

export function ReserveButtons({ className }: ReserveButtonsProps) {
  const { labels, store } = content;
  return (
    <div className={cn("grid w-full grid-cols-1 gap-[12px] lg:grid-cols-2", className)} data-task="reserve">
      <a
        href={store.hpb}
        target="_blank"
        rel="noopener noreferrer"
        className="
          flex min-h-[60px] items-center justify-center gap-[10px] bg-gold-deep px-[16px]
          text-[16px] font-medium leading-[1.4] tracking-[0.08em] text-white
          transition-opacity duration-300 hover:opacity-80 focus-visible:opacity-80
        "
      >
        <PiCalendarCheck aria-hidden="true" className="h-[22px] w-[22px] shrink-0" />
        {labels.reserveNetLong}
      </a>
      <a
        href={store.telHref}
        data-task="tel"
        className="
          flex min-h-[60px] items-center justify-center gap-[10px] border border-ink bg-white px-[16px]
          text-[16px] font-medium leading-[1.4] tracking-[0.08em] text-ink
          transition-opacity duration-300 hover:opacity-70 focus-visible:opacity-70
        "
      >
        <PiPhone aria-hidden="true" className="h-[22px] w-[22px] shrink-0" />
        <span>
          {labels.reserveTel}
          <span className="ml-[8px] font-latin text-[18px] tracking-[0.06em]">{tx(store.tel)}</span>
        </span>
      </a>
    </div>
  );
}
