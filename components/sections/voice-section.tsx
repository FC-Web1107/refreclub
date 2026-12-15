import { FadeIn } from "@/components/ui/fade-in";
import { SectionTitle } from "@/components/ui/section-title";
import { content, tx } from "@/lib/content";
import { MOTION } from "@/lib/motion";

/*
  お客様の声（参考サイト Proud の LETTERS の型：罫線で区切った一覧）
  - 口コミの本文は出典のまま（省略は「…」のみ）。出典・投稿時期はページに出さない（調査台帳に記録）
  - 番号は金の欧文
*/

export function VoiceSection() {
  const { voice, labels } = content;

  return (
    <section id="voice" className="w-full pt-[120px] md:pt-[160px] xl:pt-[200px]">
      <div className="mx-auto w-full max-w-[1080px] px-[20px] md:px-[40px] xl:px-[60px]">
        <SectionTitle latin={labels.voiceLatin} title={labels.voiceTitle} />

        <ul className="mt-[40px] border-t border-gold/40 md:mt-[56px]">
          {voice.items.map((item, i) => (
            <FadeIn
              as="li"
              key={item.text.t}
              delay={(i % 3) * MOTION.stagger}
              className="
                grid grid-cols-[44px_1fr] gap-x-[12px] gap-y-[8px] border-b border-gold/40 py-[24px]
                md:grid-cols-[72px_1fr_auto] md:items-baseline md:gap-x-[24px] md:py-[32px]
              "
            >
              <span className="font-latin text-[26px] font-light leading-[1] text-gold md:text-[32px]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <blockquote className="text-balance text-[15px] leading-[2] tracking-[0.04em] md:text-[17px]">
                {tx(item.text)}
              </blockquote>
              <p className="col-start-2 text-[13px] tracking-[0.08em] text-sub md:col-start-3 md:whitespace-nowrap">
                {tx(item.who)}
              </p>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
