"use client";

import { motion, useInView, type Variants } from "framer-motion";
import type { ReactNode, RefObject } from "react";

/** Componentes motion criados uma única vez (fora do render). */
const TAGS = {
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  li: motion.li,
  article: motion.article,
  section: motion.section,
} as const;

interface TimelineContentProps {
  children?: ReactNode;
  /** Tag HTML a renderizar. */
  as?: keyof typeof TAGS;
  className?: string;
  /** Posição na sequência; usada pelas variantes para escalonar o atraso. */
  animationNum: number;
  /** Variantes `hidden` / `visible`; `visible` pode ser função de `animationNum`. */
  customVariants?: Variants;
  /** Elemento observado: a animação dispara quando ele entra na tela. */
  timelineRef: RefObject<HTMLElement | null>;
}

/**
 * Versão em framer-motion do `timeline-animation` que o componente original de depoimentos importa.
 * Respeita prefers-reduced-motion via <MotionConfig reducedMotion="user"> (ver MotionProvider).
 */
export function TimelineContent({
  children,
  as = "div",
  className,
  animationNum,
  customVariants,
  timelineRef,
}: TimelineContentProps) {
  const visivel = useInView(timelineRef, { once: true, margin: "-10% 0px" });
  const Componente = TAGS[as];
  return (
    <Componente
      className={className}
      custom={animationNum}
      variants={customVariants}
      initial="hidden"
      animate={visivel ? "visible" : "hidden"}
    >
      {children}
    </Componente>
  );
}
