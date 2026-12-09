import { Castle, PartyPopper, Sparkles, Trophy } from "lucide-react";
import type { ReactNode } from "react";
import { FiltroLink } from "@/components/site/filtro-link";
import { Reveal } from "@/components/site/reveal";
import { Toldo } from "@/components/site/toldo";

interface Servico {
  titulo: string;
  texto: string;
  icone: ReactNode;
  /** Âncora de uma seção (sem filtro) OU categoria da vitrine. */
  ancora?: string;
  categoria?: string;
}

const iconeClasse = "size-5";

const SERVICOS: Servico[] = [
  { titulo: "Show de Mágica", texto: "Com o mágico André", icone: <Sparkles className={iconeClasse} aria-hidden="true" />, ancora: "#magica" },
  { titulo: "Brinquedos Infláveis", texto: "Pula-pulas, castelos e tobogãs", icone: <Castle className={iconeClasse} aria-hidden="true" />, categoria: "todos" },
  { titulo: "Recreação", texto: "Pintura facial e Bola Mania", icone: <PartyPopper className={iconeClasse} aria-hidden="true" />, categoria: "recreacao" },
  { titulo: "Camas Elásticas e Festa", texto: "De 2,20 a 4,20 m", icone: <Trophy className={iconeClasse} aria-hidden="true" />, categoria: "camas-elasticas" },
];

const cardClasse =
  "ingresso group flex h-full flex-col items-start gap-1.5 p-3 transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_0_var(--noite)] md:p-5";

export function Servicos() {
  return (
    <section id="servicos" aria-labelledby="titulo-servicos" className="tema-claro bg-creme text-tinta">
      <Toldo />
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-6 md:pb-16 md:pt-10">
        <Reveal>
          <h2 id="titulo-servicos" className="font-display text-[1.625rem] leading-tight md:text-4xl">
            O que a gente faz
          </h2>
        </Reveal>

        <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {SERVICOS.map((s, i) => {
            const conteudo = (
              <>
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-noite text-ouro">
                  {s.icone}
                </span>
                <span className="font-display text-base leading-tight">{s.titulo}</span>
                <span className="text-sm leading-snug text-tinta-suave">{s.texto}</span>
              </>
            );
            return (
              <li key={s.titulo}>
                <Reveal delay={i * 0.05} className="h-full">
                  {s.categoria ? (
                    <FiltroLink categoria={s.categoria} className={cardClasse}>
                      {conteudo}
                    </FiltroLink>
                  ) : (
                    <a href={s.ancora} className={cardClasse}>
                      {conteudo}
                    </a>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
