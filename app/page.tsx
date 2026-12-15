import { FixedCta } from "@/components/layout/fixed-cta";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AccessSection } from "@/components/sections/access-section";
import { BeginnersSection } from "@/components/sections/beginners-section";
import { ConceptSection } from "@/components/sections/concept-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FlowSection } from "@/components/sections/flow-section";
import { FvSection } from "@/components/sections/fv-section";
import { MenuSection } from "@/components/sections/menu-section";
import { ReserveSection } from "@/components/sections/reserve-section";
import { SalonSection } from "@/components/sections/salon-section";
import { StaffSection } from "@/components/sections/staff-section";
import { VoiceSection } from "@/components/sections/voice-section";

/*
  トップページ。セクションコンポーネントを順番に並べるだけにする
  - 並び順はお客様の疑問の順：何の店か・いつどこ（FV）→ どんな店か → はじめての方へ → 料金 → 流れ →
    空間 → 人 → 声 → 質問 → 予約 → 行き方と時間
*/

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="w-full">
        <FvSection />
        <ConceptSection />
        <BeginnersSection />
        <MenuSection />
        <FlowSection />
        <SalonSection />
        <StaffSection />
        <VoiceSection />
        <FaqSection />
        <ReserveSection />
        <AccessSection />
      </main>
      <SiteFooter />
      <FixedCta />
    </>
  );
}
