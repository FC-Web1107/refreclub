import Image from "next/image";
import { ArrowLink } from "@/components/ui/arrow-link";
import { FadeIn } from "@/components/ui/fade-in";
import { content, tx } from "@/lib/content";
import { MOTION } from "@/lib/motion";
import { asset } from "@/lib/utils";

/*
  コンセプト（参考サイト Proud の CONCEPT の型）
  - 白い面の左に縦長の写真を断ち落とし、中央に縦書きの見出し、背後に地色の大きな欧文
  - 本文の右下に、白い面からはみ出す小さめの写真を重ねる
*/

export function ConceptSection() {
  const { concept, labels } = content;

  return (
    <section id="concept" className="w-full pt-[80px] md:pt-[120px] xl:pt-[160px]">
      <div className="mx-auto w-full max-w-[1400px] md:px-[20px]">
        <div className="grid w-full grid-cols-[112px_1fr] bg-white md:grid-cols-12">
          {/* 左の縦長の写真（白い面の左端から断ち落とす） */}
          <div className="col-start-1 row-start-1 md:col-span-3 md:row-span-2">
            <Image
              src={asset(concept.image1.src)}
              alt={concept.image1.alt}
              width={720}
              height={1280}
              sizes="(min-width: 768px) 25vw, 112px"
              className="aspect-[112/420] h-auto w-full object-cover md:aspect-[300/720]"
            />
          </div>

          {/* 縦書きの見出しと背後の欧文 */}
          <div className="col-start-2 row-start-1 grid place-items-center overflow-hidden py-[40px] md:col-span-6 md:col-start-4 md:py-[80px]">
            <p
              aria-hidden="true"
              className="
                col-start-1 row-start-1 select-none whitespace-nowrap
                font-latin text-[64px] font-light leading-[1] tracking-[0.08em] text-cream
                md:text-[122px]
                xl:text-[180px]
              "
            >
              {labels.conceptLatin}
            </p>
            <FadeIn
              as="h2"
              className="
                col-start-1 row-start-1
                text-[26px] font-medium leading-[1.7] tracking-[0.18em] [writing-mode:vertical-rl]
                md:text-[31px]
                xl:text-[36px]
              "
            >
              {concept.heading.map((line) => (
                <span key={line.t} className="block">
                  {tx(line)}
                </span>
              ))}
            </FadeIn>
          </div>

          {/* 本文 */}
          <div
            className="
              col-span-2 px-[24px] pb-[48px]
              md:col-span-6 md:col-start-4 md:row-start-2 md:pl-[40px] md:pr-[24px] md:pb-[96px]
              xl:pb-[120px]
            "
          >
            <div className="flex flex-col gap-[24px] text-[16px] leading-[2.1] tracking-[0.05em] md:text-[18px] md:leading-[2.2]">
              {concept.body.map((paragraph, i) => (
                <FadeIn key={paragraph.t} as="p" delay={i * MOTION.stagger} className="text-balance">
                  {tx(paragraph)}
                </FadeIn>
              ))}
            </div>
            <ArrowLink href="#staff" label={labels.staffLink} className="mt-[40px]" />
          </div>

          {/* 右の写真（ご夫婦）。白い面から右下にはみ出す */}
          <div className="col-span-2 ml-auto w-[72%] pb-[48px] pr-[24px] md:col-span-3 md:col-start-10 md:row-start-2 md:w-full md:self-end md:pb-0 md:pr-0">
            <Image
              src={asset(concept.image2.src)}
              alt={concept.image2.alt}
              width={720}
              height={940}
              sizes="(min-width: 768px) 25vw, 70vw"
              className="aspect-[3/4] h-auto w-full object-cover md:-mb-[80px] md:translate-x-[20px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
