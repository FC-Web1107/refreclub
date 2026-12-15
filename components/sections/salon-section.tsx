import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionTitle } from "@/components/ui/section-title";
import { content, tx } from "@/lib/content";
import { MOTION } from "@/lib/motion";
import { asset } from "@/lib/utils";

/*
  サロンのこと（参考サイト Proud の SALON の型：白い面に文章、その下に横長の写真）
  - 設備・受付の事実を2列の一覧で。行頭は金の小さな菱形
  - 写真は白い面の下端に重ね、右へ断ち落とす
*/

export function SalonSection() {
  const { salon, labels } = content;

  return (
    <section id="salon" className="w-full overflow-hidden pt-[120px] md:pt-[160px] xl:pt-[200px]">
      <div className="mx-auto w-full max-w-[1280px] px-[20px] md:px-[40px] xl:px-[60px]">
        <SectionTitle latin={labels.salonLatin} title={labels.salonTitle} />

        <div className="mt-[40px] bg-white px-[20px] pb-[100px] pt-[36px] md:mt-[56px] md:px-[56px] md:pb-[160px] md:pt-[56px] xl:px-[80px]">
          <FadeIn as="p" className="text-[22px] font-medium leading-[1.6] tracking-[0.1em] md:text-[26px]">
            {salon.heading.map((line) => (
              <span key={line.t} className="inline-block">
                {tx(line)}
              </span>
            ))}
          </FadeIn>
          <ul className="mt-[24px] grid grid-cols-1 gap-x-[48px] md:mt-[32px] md:grid-cols-2">
            {salon.points.map((point, i) => (
              <FadeIn
                as="li"
                key={point.t}
                delay={(i % 2) * MOTION.stagger}
                className="flex items-baseline gap-[12px] border-b border-line py-[14px] text-[15px] leading-[1.7] tracking-[0.05em] md:text-[16px]"
              >
                <span aria-hidden="true" className="block h-[6px] w-[6px] shrink-0 -translate-y-[3px] rotate-45 bg-gold" />
                {tx(point)}
              </FadeIn>
            ))}
          </ul>
        </div>

        {/* 白い面の下端に重ねる写真（右へ断ち落とす） */}
        <div className="-mr-[20px] -mt-[64px] ml-[24px] md:-mr-[40px] md:-mt-[120px] md:ml-[120px] xl:-mr-[60px] xl:ml-[240px]">
          <Image
            src={asset(salon.image.src)}
            alt={salon.image.alt}
            width={1280}
            height={720}
            sizes="(min-width: 768px) 80vw, 100vw"
            className="aspect-[16/10] h-auto w-full object-cover md:aspect-[16/8]"
          />
        </div>
      </div>
    </section>
  );
}
