"use client";

import { useRef } from "react";
import { Quote } from "lucide-react";
import type { Variants } from "framer-motion";
import { SITE } from "@/lib/site";
import { DEPOIMENTOS } from "@/lib/depoimentos";
import { TimelineContent } from "@/components/ui/timeline-animation";

const revealVariants: Variants = {
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { delay: i * 0.25, duration: 0.5 },
  }),
  hidden: { filter: "blur(10px)", y: -20, opacity: 0 },
};

/**
 * Adaptação do componente original de depoimentos: 1 coluna no celular, 3 no desktop.
 * SÓ aparece com SITE.mostrarDepoimentos === true E depoimentos reais em lib/depoimentos.ts.
 */
export function Depoimentos() {
  const ref = useRef<HTMLElement>(null);
  if (!SITE.mostrarDepoimentos || DEPOIMENTOS.length === 0) return null;

  return (
    <section
      id="depoimentos"
      aria-labelledby="titulo-depoimentos"
      ref={ref}
      className="tema-claro bg-creme-2 px-4 py-10 text-tinta md:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <TimelineContent
          as="h2"
          className="font-display text-[1.625rem] leading-tight md:text-4xl"
          animationNum={0}
          customVariants={revealVariants}
          timelineRef={ref}
        >
          <span id="titulo-depoimentos">Quem já fez festa com a gente</span>
        </TimelineContent>

        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {DEPOIMENTOS.map((d, i) => (
            <li key={`${d.autor}-${i}`}>
              <TimelineContent
                animationNum={i + 1}
                customVariants={revealVariants}
                timelineRef={ref}
                className="flex h-full flex-col justify-between ingresso p-4"
              >
                <Quote className="size-7 text-circo" aria-hidden="true" />
                <blockquote className="mt-3 text-lg leading-relaxed">“{d.texto}”</blockquote>
                <p className="mt-4 text-base font-extrabold">
                  {d.autor}
                  {d.detalhe && <span className="block font-normal text-tinta-suave">{d.detalhe}</span>}
                </p>
              </TimelineContent>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
