import { FadeIn } from "@/components/ui/fade-in";
import { cn } from "@/lib/utils";

/*
  セクション見出し（参考サイト Proud の見出しの型）
  - 細い欧文の大きな文字（背景の飾り）と、縦書きの和文見出しを同じセルに重ねる
  - 欧文は飾りなので aria-hidden。見出しの意味は和文（h2）で伝える
  - tone="white"：地色の上に白の欧文（既定）／tone="cream"：白い面の上に地色の欧文
*/

type SectionTitleProps = {
  latin: string;
  title: string;
  tone?: "white" | "cream";
  className?: string;
};

export function SectionTitle({ latin, title, tone = "white", className }: SectionTitleProps) {
  return (
    // 大きな欧文は SP で画面幅を超えるので、左右の余白まで広げてから切り取る（横スクロールを出さない）
    <div className={cn("-mx-[20px] grid place-items-center overflow-hidden md:-mx-[40px] xl:mx-0", className)}>
      <p
        aria-hidden="true"
        className={cn(
          `
            col-start-1 row-start-1 select-none
            whitespace-nowrap text-center font-latin text-[56px] font-light leading-[1] tracking-[0.06em]
            md:text-[68px]
            xl:text-[80px]
          `,
          tone === "white" ? "text-white" : "text-cream",
        )}
      >
        {latin}
      </p>
      <FadeIn
        as="h2"
        className="
          col-start-1 row-start-1 py-[8px]
          text-[22px] font-medium leading-[1.3] tracking-[0.16em] text-ink [writing-mode:vertical-rl]
          md:text-[26px]
        "
      >
        {title}
      </FadeIn>
    </div>
  );
}
