import Image from "next/image";
import { ArrowLink } from "@/components/ui/arrow-link";
import { DecoCircles } from "@/components/ui/deco-circles";
import { FadeIn } from "@/components/ui/fade-in";
import { ReserveButtons } from "@/components/ui/reserve-buttons";
import { content, tx } from "@/lib/content";
import { MOTION } from "@/lib/motion";
import { asset } from "@/lib/utils";

/*
  ファーストビュー（参考サイト Proud の FV ＋ NEWS カードの型）
  - SP：キャッチ → リード → 右に断ち落とした縦長写真 → 写真に重なる白いカード（営業時間・アクセス・予約）
  - PC：左下にキャッチ、右に縦長写真、写真の下端に白いカードを重ねる
  - お客様が最初に知りたい「いつ開いているか・どこか・どう予約するか」を、カードで最初の画面に出す
*/

export function FvSection() {
  const { fv, labels } = content;
  const infoLabel: Record<string, string> = {
    hours: labels.hoursTitle,
    closed: labels.closedTitle,
    access: labels.accessTitle,
    parking: labels.parkingTitle,
  };

  return (
    <section id="top" className="relative w-full overflow-hidden pt-[70px] md:pt-[80px] xl:pt-[90px]">
      {/* 背景の円の線（装飾。位置を固定するため absolute。overflow-hidden の中に収める） */}
      <DecoCircles className="absolute left-[-120px] top-[60px] w-[420px] md:w-[560px] xl:left-[-80px] xl:w-[640px]" />

      <div
        className="
          relative mx-auto grid w-full max-w-[1280px] grid-cols-1 px-[20px]
          md:grid-cols-12 md:gap-x-[24px] md:px-[40px]
          xl:gap-x-[32px] xl:px-[60px]
        "
      >
        {/* キャッチとリード */}
        <div
          className="
            flex flex-col pt-[48px]
            md:col-span-6 md:row-start-1 md:justify-end md:pb-[160px] md:pt-[40px]
            xl:pb-[200px]
          "
        >
          <h1 className="flex flex-col gap-[20px] md:gap-[28px]">
            <span className="text-[13px] leading-[1.6] tracking-[0.12em] text-sub md:text-[15px]">
              {fv.eyebrow.map((part) => (
                <span key={part.t} className="mr-[0.6em] inline-block">
                  {tx(part)}
                </span>
              ))}
            </span>
            <span className="text-[34px] font-medium leading-[1.55] tracking-[0.08em] md:text-[44px] xl:text-[54px]">
              {fv.catch.map((line) => (
                <span key={line.t} className="block">
                  {tx(line)}
                </span>
              ))}
            </span>
          </h1>
          <FadeIn
            as="p"
            duration={MOTION.durationShort}
            className="mt-[20px] text-pretty text-[16px] leading-[1.9] tracking-[0.06em] md:mt-[28px] md:text-[18px]"
          >
            {tx(fv.lead)}
          </FadeIn>
        </div>

        {/* メインビジュアル（SP は右に断ち落とす） */}
        <figure className="-mr-[20px] ml-[48px] mt-[32px] grid md:col-span-6 md:col-start-7 md:row-start-1 md:m-0">
          <Image
            src={asset(fv.image.src)}
            alt={fv.image.alt}
            width={1160}
            height={1519}
            sizes="(min-width: 1024px) 50vw, 90vw"
            fetchPriority="high"
            className="col-start-1 row-start-1 aspect-[322/420] h-auto w-full object-cover md:aspect-[580/760]"
          />
          {/* 写真の人物の名前（写真の左上に重ねる） */}
          <figcaption
            className="
              col-start-1 row-start-1 m-[12px] self-start justify-self-start bg-white/90 px-[10px] py-[6px]
              text-[12px] leading-[1.6] tracking-[0.04em]
              md:m-[16px] md:text-[13px]
            "
          >
            {tx(fv.caption)}
          </figcaption>
        </figure>

        {/* 写真に重なる白いカード（営業時間・アクセス・予約） */}
        <div
          className="
            relative z-10 -mt-[48px] w-full bg-white px-[20px] pb-[24px] pt-[20px]
            md:col-span-8 md:col-start-5 md:row-start-2 md:-mt-[104px] md:px-[32px] md:pb-[32px] md:pt-[28px]
            xl:col-span-7 xl:col-start-6 xl:-mt-[160px]
          "
          data-task="hours"
        >
          <p className="font-latin text-[30px] font-light leading-[1] tracking-[0.02em] text-gold md:text-[36px]">
            {labels.infoLatin}
          </p>
          <dl className="mt-[16px] grid grid-cols-[5.5em_1fr] text-[14px] leading-[1.7] md:text-[15px]">
            {fv.info.map((row) => (
              <div key={row.kind} className="col-span-2 grid grid-cols-subgrid border-b border-line py-[10px]">
                <dt className="text-gold-deep">{infoLabel[row.kind]}</dt>
                <dd data-task={row.kind === "access" ? "access" : undefined}>{tx(row.value)}</dd>
              </div>
            ))}
          </dl>
          <ReserveButtons className="mt-[20px]" />
          <ArrowLink href="#menu" label={labels.menuLink} className="mt-[8px]" />
        </div>
      </div>
    </section>
  );
}
