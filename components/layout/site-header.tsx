import Link from "next/link";
import { SiteMenu } from "@/components/layout/site-menu";
import { content, tx } from "@/lib/content";

/*
  ヘッダー（参考サイト Proud の型：左にロゴ、PC は横並びのナビ、最後の「アクセス」だけ金の線で囲む）
  - 1280px 未満は右上の MENU ボタンで全画面メニューを開く
  - ロゴは店名の文字組み（ロゴ画像は横長で小さいため、フッターに置く）
*/

export function SiteHeader() {
  const { labels, store } = content;
  const nav = labels.nav;
  const last = nav[nav.length - 1];

  return (
    <header className="fixed left-0 top-0 z-40 w-full bg-cream/95">
      <div
        className="
          mx-auto flex h-[70px] w-full max-w-[1440px] items-center justify-between pl-[20px]
          md:h-[80px] md:pl-[40px]
          xl:h-[90px] xl:pl-[40px] xl:pr-[40px]
        "
      >
        <Link href="#top" className="flex flex-col leading-[1] text-ink">
          <span className="font-latin text-[28px] font-normal tracking-[0.04em] md:text-[32px]">
            {tx(store.nameEn)}
          </span>
          <span className="mt-[4px] text-[11px] tracking-[0.3em]">{tx(store.name)}</span>
        </Link>

        <nav aria-label={labels.navTitle} className="hidden xl:block">
          <ul className="flex items-center gap-[28px] text-[15px] leading-[1] tracking-[0.05em]">
            {nav.slice(0, -1).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-[12px] transition-opacity duration-300 hover:opacity-60 focus-visible:opacity-60"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={last.href}
                className="
                  block border-x border-gold px-[18px] py-[8px] text-gold-deep
                  transition-opacity duration-300 hover:opacity-60 focus-visible:opacity-60
                "
              >
                {last.label}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="xl:hidden">
          <SiteMenu />
        </div>
      </div>
    </header>
  );
}
