import Link from "next/link";
import { PiInstagramLogo, PiPhone } from "react-icons/pi";
import { content } from "@/lib/content";

/*
  どこからでも押せる予約の入口（参考サイト Proud の型）
  - SP・タブレット（1280px 未満）：画面下の固定バー。金の「ネット予約」と黒の「TEL」
  - PC（1280px 以上）：右下に縦書きの金のタブ（ご予約へ）、右中ほどに縦書きの Instagram、左下に GO TOP
*/

export function FixedCta() {
  const { labels, store } = content;

  return (
    <>
      {/* SP・タブレット：画面下の固定バー */}
      <div className="fixed bottom-0 left-0 z-30 grid w-full grid-cols-[1fr_72px] xl:hidden">
        <a
          href={store.hpb}
          target="_blank"
          rel="noopener noreferrer"
          data-task="reserve"
          className="
            flex h-[60px] items-center justify-center gap-[14px] bg-gold-deep
            text-[18px] leading-[1] tracking-[0.1em] text-white
          "
        >
          <span className="border-x border-white/70 px-[10px] text-[12px] tracking-[0.08em]">
            {labels.reserveTabSub}
          </span>
          {labels.reserveNet}
        </a>
        <a
          href={store.telHref}
          data-task="tel"
          className="flex h-[60px] flex-col items-center justify-center gap-[4px] bg-ink font-latin text-[12px] tracking-[0.1em] text-white"
        >
          <PiPhone aria-hidden="true" className="h-[24px] w-[24px]" />
          {labels.telShort}
        </a>
      </div>

      {/* PC：右下の予約タブ */}
      <Link
        href="#reserve"
        data-task="reserve"
        className="
          fixed bottom-[24px] right-0 z-30 hidden w-[64px] flex-col items-center gap-[12px] bg-gold-deep py-[24px]
          text-[18px] leading-[1] tracking-[0.2em] text-white [writing-mode:vertical-rl]
          transition-opacity duration-300 hover:opacity-80 focus-visible:opacity-80
          xl:flex
        "
      >
        <span className="border-y border-white/70 py-[8px] text-[12px] tracking-[0.12em]">{labels.reserveTabSub}</span>
        {labels.reserveTab}
      </Link>

      {/* PC：右の Instagram */}
      <a
        href={store.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="
          fixed right-[20px] top-[40%] z-30 hidden items-center gap-[8px]
          font-latin text-[14px] tracking-[0.1em] text-ink [writing-mode:vertical-rl]
          transition-opacity duration-300 hover:opacity-60 focus-visible:opacity-60
          xl:flex
        "
      >
        <PiInstagramLogo aria-hidden="true" className="h-[18px] w-[18px] rotate-90" />
        {labels.instagram}
      </a>

      {/* PC：左下の GO TOP */}
      <Link
        href="#top"
        className="
          fixed bottom-[24px] left-[16px] z-30 hidden items-center gap-[10px]
          font-latin text-[12px] tracking-[0.12em] text-ink [writing-mode:vertical-rl]
          transition-opacity duration-300 hover:opacity-60 focus-visible:opacity-60
          xl:flex
        "
      >
        <span aria-hidden="true" className="block h-[8px] w-[8px] rounded-full bg-rouge" />
        {labels.goTop}
      </Link>
    </>
  );
}
