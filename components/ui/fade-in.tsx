"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { MOTION } from "@/lib/motion";

/*
  フェードインアニメーション（CLAUDE.md セクション14 参照）
  - 下から現れるフェードインは、テキストでも画像・カードでもこの FadeIn を使い、同じ動きを独自に実装しない
  - すべての要素に一律で付けず、見出しとリード文など、意味のあるまとまりごとに付ける
  - 画面内に入ったときに 1 回だけ opacity 0 → 1 でフェードインする
  - prefers-reduced-motion が有効な場合はアニメーションしない
  - as で描画するタグを指定できる（見出しは h2 など、意味のあるタグを保つ）
  - 時間・イージング・移動量は lib/motion.ts の定数を使う
*/

const motionTags = {
  div: motion.div,
  p: motion.p,
  span: motion.span,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  li: motion.li,
} as const;

type FadeInTag = keyof typeof motionTags;

type FadeInProps = {
  /** 描画するタグ。デフォルトは div */
  as?: FadeInTag;
  /** アニメーション開始までの遅延（秒）。複数要素を順番に出すときに使う（MOTION.stagger の倍数で指定する） */
  delay?: number;
  /** 動きの時間（秒）。省略時は MOTION.duration。ファーストビューでは MOTION.durationShort を渡す */
  duration?: number;
  className?: string;
  children: ReactNode;
};

export function FadeIn({
  as = "div",
  delay = 0,
  duration = MOTION.duration,
  className,
  children,
}: FadeInProps) {
  const reduceMotion = useReducedMotion();
  const Tag = motionTags[as];

  return (
    <Tag
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: MOTION.distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: MOTION.viewportAmount }}
      transition={{ duration, ease: MOTION.ease, delay }}
    >
      {children}
    </Tag>
  );
}
