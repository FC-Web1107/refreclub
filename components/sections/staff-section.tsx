import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";
import { SectionTitle } from "@/components/ui/section-title";
import { content, tx } from "@/lib/content";
import { MOTION } from "@/lib/motion";
import { asset } from "@/lib/utils";

/*
  スタッフ紹介
  - 写真は参考サイト Proud のアーチ形。役割・名前・経歴・ひとことを白い面に
  - 名前のローマ字は Cormorant（金）
*/

export function StaffSection() {
  const { staff, labels } = content;

  return (
    <section id="staff" className="w-full pt-[120px] md:pt-[160px] xl:pt-[200px]" data-task="staff">
      <div className="mx-auto w-full max-w-[1280px] px-[20px] md:px-[40px] xl:px-[60px]">
        <SectionTitle latin={labels.staffLatin} title={labels.staffTitle} />

        <div className="mt-[40px] grid grid-cols-1 gap-[32px] md:mt-[56px] md:grid-cols-2 md:gap-[32px] xl:gap-[48px]">
          {staff.people.map((person, i) => (
            <FadeIn
              key={person.name.t}
              delay={i * MOTION.stagger}
              className="grid grid-cols-[132px_1fr] gap-x-[20px] bg-white p-[20px] md:grid-cols-1 md:gap-x-[32px] md:p-[32px] lg:grid-cols-[200px_1fr] xl:p-[40px]"
            >
              <Image
                src={asset(person.image.src)}
                alt={person.image.alt}
                width={600}
                height={800}
                sizes="(min-width: 1024px) 200px, (min-width: 768px) 40vw, 132px"
                className="aspect-[3/4] h-auto w-full rounded-t-full object-cover md:mx-auto md:max-w-[240px] lg:max-w-full"
              />
              <div className="md:mt-[24px] lg:mt-0">
                <p className="text-[13px] tracking-[0.12em] text-gold-deep">{tx(person.role)}</p>
                <h3 className="mt-[6px] text-[22px] font-medium leading-[1.4] tracking-[0.12em] md:text-[26px]">
                  {tx(person.name)}
                </h3>
                <p className="mt-[4px] font-latin text-[16px] tracking-[0.06em] text-gold-deep">{person.kana}</p>
                <p className="mt-[12px] text-pretty text-[14px] leading-[1.8] tracking-[0.03em] text-sub">
                  {tx(person.career)}
                </p>
              </div>
              <p
                className="
                  col-span-2 mt-[20px] border-t border-line pt-[16px]
                  text-balance text-[16px] leading-[1.9] tracking-[0.06em]
                  md:col-span-1 lg:col-span-2 md:text-[18px]
                "
              >
                {tx(person.message)}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
