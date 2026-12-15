import { PiPlus } from "react-icons/pi";
import { SectionTitle } from "@/components/ui/section-title";
import { content, tx } from "@/lib/content";

/*
  よくあるご質問
  - 開閉は details / summary（JavaScript なしで動き、キーボードでも操作できる）
  - Q と A は金の欧文。白い面に罫線で区切る
*/

export function FaqSection() {
  const { faq, labels } = content;

  return (
    <section id="faq" className="w-full pt-[120px] md:pt-[160px] xl:pt-[200px]">
      <div className="mx-auto w-full max-w-[1080px] px-[20px] md:px-[40px] xl:px-[60px]">
        <SectionTitle latin={labels.faqLatin} title={labels.faqTitle} />

        <div className="mt-[40px] bg-white px-[20px] py-[8px] md:mt-[56px] md:px-[48px] md:py-[16px]">
          {faq.map((item) => (
            <details key={item.q.t} className="group border-b border-line last:border-b-0">
              <summary
                className="
                  grid min-h-[64px] cursor-pointer list-none grid-cols-[32px_1fr_24px] items-center gap-x-[12px] py-[16px]
                  text-[16px] font-medium leading-[1.6] tracking-[0.05em]
                  md:text-[17px] [&::-webkit-details-marker]:hidden
                "
              >
                <span aria-hidden="true" className="font-latin text-[26px] font-light leading-[1] text-gold">
                  Q
                </span>
                {tx(item.q)}
                <PiPlus
                  aria-hidden="true"
                  className="h-[20px] w-[20px] text-gold transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <div className="grid grid-cols-[32px_1fr] gap-x-[12px] pb-[20px] md:pr-[36px]">
                <span aria-hidden="true" className="font-latin text-[26px] font-light leading-[1.2] text-rouge">
                  A
                </span>
                <p className="text-pretty text-[15px] leading-[1.9] tracking-[0.04em] text-sub md:text-[16px]">{tx(item.a)}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
