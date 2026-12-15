import { PiArrowUpRight, PiPhone } from "react-icons/pi";
import { FadeIn } from "@/components/ui/fade-in";
import { content, tx } from "@/lib/content";

/*
  ご予約・お問い合わせ（参考サイト Proud の「お問い合わせ / 予約」の型）
  - 白い帯に見出しと説明。予約の行は大きな欧文（HOT PEPPER / TEL）を背景の飾りに重ねる
  - 行の右に矢印、下に金の線と赤の差し色
*/

export function ReserveSection() {
  const { reserve, labels, store } = content;
  const rows = [
    { href: store.hpb, latin: labels.hpbLatin, label: labels.reserveNetLong, external: true, task: "reserve" },
    { href: store.telHref, latin: labels.telLatin, label: `${labels.reserveTel}　${tx(store.tel)}`, external: false, task: "tel" },
  ];

  return (
    <section id="reserve" className="w-full pt-[120px] md:pt-[160px] xl:pt-[200px]">
      <div className="mx-auto w-full max-w-[1400px] md:px-[20px]">
        <div className="bg-white px-[20px] py-[56px] md:px-[60px] md:py-[80px] xl:py-[100px]">
          <FadeIn as="h2" className="text-center text-[22px] font-medium leading-[1.6] tracking-[0.12em] md:text-[24px]">
            {labels.reserveTitle}
          </FadeIn>
          <p className="mx-auto mt-[20px] max-w-[760px] text-pretty text-[15px] leading-[2] tracking-[0.05em] md:text-center md:text-[16px]">
            {tx(reserve.lead)}
          </p>

          <ul className="mx-auto mt-[32px] flex max-w-[760px] flex-col gap-[8px] md:mt-[48px]">
            {rows.map((row) => (
              <li key={row.latin}>
                <a
                  href={row.href}
                  data-task={row.task}
                  {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group grid min-h-[88px] grid-cols-[1fr_auto] items-center border-b border-gold/50 md:min-h-[112px]"
                >
                  <span className="grid items-center">
                    <span
                      aria-hidden="true"
                      className="
                        col-start-1 row-start-1 select-none whitespace-nowrap
                        font-latin text-[44px] font-light leading-[1] tracking-[0.04em] text-cream
                        md:text-[64px]
                        xl:text-[80px]
                      "
                    >
                      {row.latin}
                    </span>
                    <span className="col-start-1 row-start-1 pl-[8px] text-[17px] leading-[1.5] tracking-[0.06em] md:pl-[24px] md:text-[20px]">
                      {row.label}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="
                      -mb-px flex items-center self-stretch border-b border-rouge px-[16px] text-[24px]
                      transition-transform duration-300 group-hover:translate-x-[4px] md:px-[24px]
                    "
                  >
                    {row.external ? <PiArrowUpRight /> : <PiPhone />}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <p className="mx-auto mt-[24px] max-w-[760px] text-balance text-[13px] leading-[1.9] tracking-[0.04em] text-sub md:text-center">
            {tx(reserve.note)}
          </p>
        </div>
      </div>
    </section>
  );
}
