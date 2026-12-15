import { cn } from "@/lib/utils";

/*
  背景の細い円の線（参考サイト Proud の地の飾りの型）
  - 線はコードで描く（CLAUDE.md セクション13）。装飾なので aria-hidden
  - 置く側で位置を決める。はみ出しは置く側の overflow-hidden の中に収める
*/

type DecoCirclesProps = {
  className?: string;
};

export function DecoCircles({ className }: DecoCirclesProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 600"
      fill="none"
      className={cn("pointer-events-none h-auto text-gold/25", className)}
    >
      <circle cx="300" cy="300" r="299" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <circle cx="230" cy="250" r="180" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <circle cx="430" cy="90" r="5" fill="currentColor" />
    </svg>
  );
}
