"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ReserveButtons } from "@/components/ui/reserve-buttons";
import { content, tx } from "@/lib/content";

/*
  MENU ボタンと全画面メニュー（1280px 未満）
  - 参考サイト Proud の型：右上の白い四角に、3つの点と「MENU」
  - オーバーレイは body 直下に Portal で出す（固定ヘッダーの中で fixed が潰れないように）
  - 開いたら CLOSE にフォーカス、閉じたら MENU ボタンに戻す。Esc でも閉じる。開いている間は背面のスクロールを止める
*/

export function SiteMenu() {
  const [open, setOpen] = useState(false);
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const { labels, store } = content;

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      closeRef.current?.focus();
      wasOpen.current = true;
    } else {
      document.body.style.overflow = "";
      if (wasOpen.current) openerRef.current?.focus();
      wasOpen.current = false;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        ref={openerRef}
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(true)}
        className="
          flex h-[70px] w-[70px] flex-col items-center justify-center gap-[6px] bg-white
          font-latin text-[14px] leading-[1] tracking-[0.08em] text-ink
          md:h-[80px] md:w-[80px]
        "
      >
        <span aria-hidden="true" className="flex flex-col items-center gap-[5px]">
          <span className="block h-[4px] w-[4px] rounded-full bg-gold" />
          <span className="block h-[4px] w-[4px] rounded-full bg-gold" />
          <span className="block h-[4px] w-[4px] rounded-full bg-rouge" />
        </span>
        {labels.menu}
      </button>

      {open &&
        createPortal(
          <div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label={labels.navTitle}
            className="fixed inset-0 z-[60] overflow-y-auto bg-cream text-ink"
          >
            <div className="mx-auto flex min-h-full w-full max-w-[600px] flex-col px-[24px] pb-[48px] pt-[16px]">
              <div className="flex justify-end">
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="min-h-[48px] px-[8px] font-latin text-[16px] tracking-[0.1em]"
                >
                  {labels.close}
                </button>
              </div>
              <nav aria-label={labels.navTitle} className="mt-[24px]">
                <ul className="flex flex-col">
                  {labels.nav.map((item) => (
                    <li key={item.href} className="border-b border-line">
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="block py-[18px] text-[18px] leading-[1.4] tracking-[0.08em]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-[32px]">
                <ReserveButtons />
              </div>
              <p className="mt-[24px] text-[14px] leading-[1.8] text-sub">
                {tx(store.address)}
                <br />
                {tx(store.access)}
              </p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
