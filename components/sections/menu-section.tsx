import Image from "next/image";
import { ArrowLink } from "@/components/ui/arrow-link";
import { FadeIn } from "@/components/ui/fade-in";
import { ReserveButtons } from "@/components/ui/reserve-buttons";
import { SectionTitle } from "@/components/ui/section-title";
import { content, tx } from "@/lib/content";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/utils";

/*
  メニュー・料金（参考サイト Proud の MENU の型：白い面に説明、写真を組み合わせる）
  - 種類ごとに白い面。PC は写真と料金表を左右に置き、種類ごとに左右を入れ替える
  - 料金表は罫線でそろえる（囲みを増やさない）。料金のすぐ下に予約ボタン
*/

export function MenuSection() {
  const { menu, labels, store } = content;

  return (
    <section id="menu" className="w-full pt-[120px] md:pt-[160px] xl:pt-[200px]">
      <div className="mx-auto w-full max-w-[1280px] px-[20px] md:px-[40px] xl:px-[60px]">
        <SectionTitle latin={labels.menuLatin} title={labels.menuTitle} />

        <FadeIn as="p" className="mx-auto mt-[32px] max-w-[720px] text-[15px] leading-[2] tracking-[0.05em] text-balance md:mt-[48px] md:text-center md:text-[16px]">
          {tx(menu.intro)}
        </FadeIn>

        <div className="mt-[40px] flex flex-col gap-[32px] md:mt-[56px] md:gap-[48px]" data-task="price">
          {menu.groups.map((group, i) => (
            <article
              key={group.id}
              id={`menu-${group.id}`}
              className="grid grid-cols-1 bg-white lg:grid-cols-12"
              data-task="menu"
            >
              <div className={cn("lg:col-span-5", i % 2 === 1 && "lg:order-2")}>
                <Image
                  src={asset(group.image.src)}
                  alt={group.image.alt}
                  width={1000}
                  height={760}
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="aspect-[4/3] h-auto w-full object-cover lg:aspect-auto lg:h-full"
                />
              </div>
              <div className="px-[20px] pb-[32px] pt-[28px] md:px-[40px] md:pb-[48px] md:pt-[40px] lg:col-span-7">
                <p className="font-latin text-[26px] font-light leading-[1] tracking-[0.04em] text-gold md:text-[34px]">
                  {group.latin}
                </p>
                <h3 className="mt-[10px] text-[20px] font-medium leading-[1.5] tracking-[0.08em] md:text-[24px]">
                  {tx(group.title)}
                </h3>
                <p className="mt-[14px] text-pretty text-[15px] leading-[1.9] tracking-[0.04em] text-sub">
                  {tx(group.desc)}
                </p>
                <ul className="mt-[20px] border-t border-line">
                  {group.items.map((item) => (
                    <li key={item.name.t} className="grid grid-cols-[1fr_auto] items-baseline gap-x-[16px] border-b border-line py-[14px]">
                      <span className="text-balance text-[15px] leading-[1.6] tracking-[0.04em] md:text-[16px]">
                        {tx(item.name)}
                        {"detail" in item && item.detail && (
                          <span className="mt-[2px] block text-[13px] leading-[1.7] text-sub">{tx(item.detail)}</span>
                        )}
                      </span>
                      <span className="whitespace-nowrap font-latin text-[22px] leading-[1] tracking-[0.02em] lining-nums tabular-nums md:text-[24px]">
                        <span className="text-[16px]">¥</span>
                        {tx(item.price)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-[40px] w-full max-w-[720px] md:mt-[56px]">
          <ReserveButtons />
          <ArrowLink href={store.coupon} label={labels.coupon} className="mx-auto mt-[12px]" />
        </div>
      </div>
    </section>
  );
}
