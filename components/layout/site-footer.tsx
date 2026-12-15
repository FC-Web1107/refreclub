import Image from "next/image";
import Link from "next/link";
import { PiInstagramLogo } from "react-icons/pi";
import { content, tx } from "@/lib/content";
import { asset } from "@/lib/utils";

/*
  フッター（参考サイト Proud の型：生成りより濃い地色、縦書きのナビ、ロゴ）
  - SP は画面下の固定バーと重ならないよう、下に余白をとる
*/

export function SiteFooter() {
  const { labels, store } = content;

  return (
    <footer className="w-full bg-taupe pb-[100px] pt-[56px] md:pt-[80px] xl:pb-[40px]">
      <div className="mx-auto w-full max-w-[1280px] px-[20px] md:px-[40px] xl:px-[60px]">
        <nav aria-label={labels.navTitle}>
          <ul className="grid grid-cols-2 gap-x-[16px] md:flex md:justify-center md:gap-[48px]">
            {labels.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="
                    block py-[10px] text-[14px] leading-[1.6] tracking-[0.12em]
                    transition-opacity duration-300 hover:opacity-60
                    md:py-0 md:[writing-mode:vertical-rl]
                  "
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-[40px] flex flex-col gap-[24px] border-t border-ink/20 pt-[32px] md:mt-[56px] md:flex-row md:items-end md:justify-between">
          <div>
            <Image
              src={asset("/common/logo.webp")}
              alt={tx(store.name)}
              width={734}
              height={226}
              sizes="200px"
              className="h-auto w-full max-w-[200px]"
            />
            <p className="mt-[16px] text-[13px] leading-[1.9] tracking-[0.04em]">
              {tx(store.address)}
              <br />
              {tx(store.access)}
              <br />
              <a href={store.telHref} className="inline-block py-[10px] font-latin text-[18px] tracking-[0.06em]">
                {tx(store.tel)}
              </a>
            </p>
          </div>
          <div className="flex flex-col gap-[12px] md:items-end">
            <a
              href={store.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-[8px] font-latin text-[15px] tracking-[0.08em] hover:opacity-60"
            >
              <PiInstagramLogo aria-hidden="true" className="h-[20px] w-[20px]" />
              {labels.instagram}
            </a>
            <small className="font-latin text-[12px] tracking-[0.08em] text-ink/80">{labels.copyright}</small>
          </div>
        </div>
      </div>
    </footer>
  );
}
