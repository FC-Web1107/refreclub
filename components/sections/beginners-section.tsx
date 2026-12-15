import Link from "next/link";
import type { IconType } from "react-icons";
import { PiArrowRight, PiChatsCircle, PiFootprints, PiLeaf, PiUsersThree } from "react-icons/pi";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionTitle } from "@/components/ui/section-title";
import { content } from "@/lib/content";
import { MOTION } from "@/lib/motion";

/*
  はじめての方へ（参考サイト Proud の FOR BEGINNER'S の型）
  - 上が半円のアーチ形の白いカード。線のアイコン、金の欧文、和文、右下に矢印と赤の差し色
  - 初めての人が知りたい「料金・流れ・人・質問」へ、ページ内リンクで1タップで届くようにする
*/

const ICONS: Record<string, IconType> = {
  leaf: PiLeaf,
  steps: PiFootprints,
  people: PiUsersThree,
  qa: PiChatsCircle,
};

export function BeginnersSection() {
  const { labels } = content;

  return (
    <section id="beginners" className="w-full pt-[120px] md:pt-[160px] xl:pt-[200px]">
      <div className="mx-auto w-full max-w-[1280px] px-[20px] md:px-[40px] xl:px-[60px]">
        <SectionTitle latin={labels.beginnersLatin} title={labels.beginnersTitle} />

        <ul className="mt-[40px] grid grid-cols-2 gap-[16px] md:mt-[56px] md:gap-[20px] lg:grid-cols-4 xl:gap-[24px]">
          {labels.cards.map((card, i) => {
            const Icon = ICONS[card.icon];
            return (
              <FadeIn as="li" key={card.href} delay={i * MOTION.stagger}>
                <Link
                  href={card.href}
                  className="
                    group flex h-full flex-col items-center rounded-t-full bg-white px-[12px] pb-[16px] pt-[32px]
                    text-center
                    transition-opacity duration-300 hover:opacity-80 focus-visible:opacity-80
                    md:pb-[24px] md:pt-[48px]
                  "
                >
                  <Icon aria-hidden="true" className="h-[40px] w-[40px] text-gold md:h-[52px] md:w-[52px]" />
                  <span className="mt-[16px] font-latin text-[24px] font-light leading-[1.15] tracking-[0.02em] text-gold md:text-[34px] xl:text-[44px]">
                    {card.latin.map((word) => (
                      <span key={word} className="block">
                        {word}
                      </span>
                    ))}
                  </span>
                  <span className="mt-[12px] text-balance text-[14px] leading-[1.6] tracking-[0.06em] md:text-[16px]">
                    {card.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="
                      ml-auto mt-auto flex items-center border-b border-rouge px-[12px] pt-[24px] text-[22px]
                      transition-transform duration-300 group-hover:translate-x-[4px]
                    "
                  >
                    <PiArrowRight />
                  </span>
                </Link>
              </FadeIn>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
