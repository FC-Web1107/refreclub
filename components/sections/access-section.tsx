import { PiMapPin } from "react-icons/pi";
import { ArrowLink } from "@/components/ui/arrow-link";
import { HoursTable } from "@/components/ui/hours-table";
import { SectionTitle } from "@/components/ui/section-title";
import { content, tx } from "@/lib/content";
import { asset } from "@/lib/utils";

/*
  アクセス・営業時間（参考サイト Proud の ACCESS の型：店舗情報と地図）
  - 営業時間は曜日ごとの表で、今日の行を強調
  - 駅からの道順は店の案内文のまま2ルート
  - 地図は住所から Google マップを埋め込み、「Googleマップで開く」を添える
*/

export function AccessSection() {
  const { store, labels } = content;
  const mapQuery = encodeURIComponent(store.mapEmbed);
  const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
  const mapOpenUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
  const rows = [
    { label: labels.addressTitle, value: tx(store.address), task: "access" },
    { label: labels.accessTitle, value: tx(store.access), task: "access" },
    { label: labels.parkingTitle, value: tx(store.parking), task: "parking" },
    { label: labels.closedTitle, value: tx(store.closed), task: "hours" },
    { label: labels.paymentTitle, value: tx(store.payment), task: undefined },
  ];

  return (
    <section id="access" className="w-full pb-[120px] pt-[120px] md:pb-[160px] md:pt-[160px] xl:pt-[200px]">
      <div className="mx-auto w-full max-w-[1280px] px-[20px] md:px-[40px] xl:px-[60px]">
        <SectionTitle latin={labels.accessLatin} title={labels.accessTitle2} />

        <div className="mt-[40px] grid grid-cols-1 gap-[32px] md:mt-[56px] md:gap-[40px] lg:grid-cols-12 xl:gap-[48px]">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-[8px] text-[20px] font-medium tracking-[0.1em]">
              <PiMapPin aria-hidden="true" className="h-[22px] w-[22px] text-gold" />
              {tx(store.name)}
            </p>
            <dl className="mt-[16px] border-t border-line text-[15px] leading-[1.8] tracking-[0.04em]">
              {rows.map((row) => (
                <div key={row.label} className="grid grid-cols-[5.5em_1fr] gap-x-[12px] border-b border-line py-[12px]" data-task={row.task}>
                  <dt className="text-gold-deep">{row.label}</dt>
                  <dd className="break-words">{row.value}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[5.5em_1fr] gap-x-[12px] border-b border-line py-[12px]" data-task="tel">
                <dt className="text-gold-deep">{labels.telTitle}</dt>
                <dd>
                  <a href={store.telHref} className="inline-block py-[10px] font-latin text-[22px] leading-[1.2] tracking-[0.06em] underline-offset-4 hover:underline">
                    {tx(store.tel)}
                  </a>
                </dd>
              </div>
            </dl>
            <h3 className="mt-[32px] text-[16px] font-medium tracking-[0.1em]">{labels.hoursTitle}</h3>
            <div className="mt-[8px] bg-white">
              <HoursTable />
            </div>
          </div>

          <div className="lg:col-span-7">
            <iframe
              src={asset(mapEmbedUrl)}
              title={`${tx(store.name)}の地図`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[4/3] h-auto w-full border-0 lg:aspect-[16/11]"
            />
            <ArrowLink href={mapOpenUrl} label={labels.mapOpen} className="mt-[8px]" />

            <h3 className="mt-[32px] text-[16px] font-medium tracking-[0.1em]">{labels.routeTitle}</h3>
            <ol className="mt-[12px] flex flex-col gap-[12px]">
              {[store.route1, store.route2].map((route, i) => (
                <li key={route.t} className="bg-white p-[16px] md:p-[20px]">
                  <p className="font-latin text-[18px] tracking-[0.06em] text-gold-deep">
                    {i === 0 ? labels.route1 : labels.route2}
                  </p>
                  <p className="mt-[6px] text-balance text-[14px] leading-[1.9] tracking-[0.03em] md:text-[15px]">{tx(route)}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
