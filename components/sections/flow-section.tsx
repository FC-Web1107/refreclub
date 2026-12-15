import Image from "next/image";
import { ArrowLink } from "@/components/ui/arrow-link";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionTitle } from "@/components/ui/section-title";
import { content, tx } from "@/lib/content";
import { MOTION } from "@/lib/motion";
import { asset } from "@/lib/utils";

/*
  ご来店の流れ（YOSAコースの場合）
  - 写真は参考サイト Proud のアーチ形（上が半円）で切り抜き、番号は金の欧文
  - SP は写真と文章を横に並べた縦の一覧、PC は5列で左から右へ
*/

export function FlowSection() {
  const { flow, labels } = content;

  return (
    <section id="flow" className="w-full pt-[120px] md:pt-[160px] xl:pt-[200px]" data-task="flow">
      <div className="mx-auto w-full max-w-[1280px] px-[20px] md:px-[40px] xl:px-[60px]">
        <SectionTitle latin={labels.flowLatin} title={labels.flowTitle} />
        <p className="mt-[24px] text-center text-[14px] tracking-[0.1em] text-gold-deep md:mt-[32px]">{labels.flowNote}</p>

        <ol className="mt-[32px] grid grid-cols-1 gap-[28px] md:mt-[48px] md:gap-[24px] lg:grid-cols-5">
          {flow.steps.map((step, i) => (
            <FadeIn
              as="li"
              key={step.title.t}
              delay={i * MOTION.stagger}
              className="grid grid-cols-[120px_1fr] items-start gap-x-[20px] gap-y-[20px] md:grid-cols-[200px_1fr] md:gap-x-[32px] lg:grid-cols-1"
            >
              <Image
                src={asset(step.image.src)}
                alt={step.image.alt}
                width={600}
                height={760}
                sizes="(min-width: 1024px) 20vw, (min-width: 768px) 200px, 120px"
                className="aspect-[4/5] h-auto w-full rounded-t-full object-cover"
              />
              <div>
                <p className="font-latin text-[28px] font-light leading-[1] text-gold md:text-[32px]">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-[8px] text-[18px] font-medium leading-[1.5] tracking-[0.08em]">{tx(step.title)}</h3>
                <p className="mt-[8px] text-balance text-[14px] leading-[1.9] tracking-[0.03em] text-sub md:text-[15px]">
                  {tx(step.text)}
                </p>
              </div>
            </FadeIn>
          ))}
        </ol>

        <div className="mt-[40px] flex justify-center md:mt-[56px]">
          <ArrowLink href="#reserve" label={labels.reserveLink} />
        </div>
      </div>
    </section>
  );
}
