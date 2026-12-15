import Link from "next/link";
import { PiArrowRight, PiArrowUpRight } from "react-icons/pi";
import { cn } from "@/lib/utils";

/*
  矢印つきのテキストリンク（参考サイト Proud のリンクの型）
  - 下線は金の細線、矢印の下だけ赤の差し色
  - href が # で始まればページ内リンク（Link）、http で始まれば外部リンク（a・別タブ）
*/

type ArrowLinkProps = {
  href: string;
  label: string;
  className?: string;
};

export function ArrowLink({ href, label, className }: ArrowLinkProps) {
  const external = href.startsWith("http");
  const inner = (
    <>
      <span className="py-[18px] pl-[4px]">{label}</span>
      <span
        aria-hidden="true"
        className="
          -mb-px flex items-center self-stretch border-b border-rouge px-[16px] text-[22px]
          transition-transform duration-300 group-hover:translate-x-[4px] group-focus-visible:translate-x-[4px]
        "
      >
        {external ? <PiArrowUpRight /> : <PiArrowRight />}
      </span>
    </>
  );
  const classes = cn(
    `
      group grid min-h-[56px] w-full max-w-[320px] grid-cols-[1fr_auto] items-center border-b border-gold/50
      text-[15px] leading-[1.4] tracking-[0.05em] text-ink
    `,
    className,
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
