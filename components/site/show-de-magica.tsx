import Image from "next/image";
import { Check, MessageCircle, Timer, Users, UsersRound } from "lucide-react";
import { produtoPorId } from "@/lib/produtos";
import { altProduto } from "@/lib/produtos-tipos";
import { linkWhatsAppProduto } from "@/lib/whatsapp";
import { ShinyButton } from "@/components/ui/shiny-button";
import { Button } from "@/components/ui/button";
import { EtiquetaPreco } from "@/components/site/etiqueta-preco";
import { Estrelas } from "@/components/site/estrelas";
import { Reveal } from "@/components/site/reveal";
import { Toldo } from "@/components/site/toldo";
import { CapaRotativa } from "@/components/site/capa-rotativa";

/** Itens que viram "selos" no pacote (saem da lista de "o que inclui" para não repetir). */
const SELOS_PACOTE = [
  { chave: "2 recreadores", rotulo: "2 recreadores", Icone: UsersRound },
  { chave: "Atende até 30 crianças", rotulo: "Até 30 crianças", Icone: Users },
  { chave: "Duração: 4 horas", rotulo: "4 horas", Icone: Timer },
];

export function ShowDeMagica() {
  const pacote = produtoPorId("pacote-show-de-magica");
  const avulso = produtoPorId("show-de-magica");
  const inclui = pacote.detalhes.filter((d) => !SELOS_PACOTE.some((s) => s.chave === d));

  return (
    <section id="magica" aria-labelledby="titulo-magica" className="tema-escuro relative isolate bg-noite text-creme">
      <Toldo />
      <Estrelas />
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-6 md:pb-16 md:pt-10">
        <Reveal>
          <h2 id="titulo-magica" className="font-display text-[1.625rem] leading-tight md:text-5xl">
            Show de Mágica
          </h2>
          <p className="mt-2 max-w-xl text-base text-creme-suave">Show exclusivo com o mágico André.</p>
          <div aria-hidden="true" className="mt-3 h-0.5 w-16 bg-ouro" />
        </Reveal>

        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-2 md:gap-8">
          {/* Pacote */}
          <Reveal className="h-full">
            <article className="ingresso ingresso-ouro flex h-full w-full flex-col overflow-hidden">
              <div className="relative aspect-[2/3] w-full border-b-2 border-noite md:aspect-[4/3]">
                <CapaRotativa fotos={FOTOS_CARD_PACOTE} alt={altProduto(pacote)} />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-2.5 md:gap-3 md:p-5">
                <div className="flex flex-col items-start gap-2 md:flex-row md:flex-wrap md:items-center md:justify-between">
                  <h3 className="font-display text-base leading-tight md:text-xl">{pacote.nome}</h3>
                  <EtiquetaPreco produto={pacote} />
                </div>

                <details className="group">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 py-1 text-base font-bold underline decoration-circo decoration-2 underline-offset-4 focus-visible:outline-none">
                    <span>Ver o que inclui</span>
                  </summary>
                  <ul className="mt-2 flex flex-wrap gap-2" aria-label="Resumo do pacote">
                    {SELOS_PACOTE.map(({ rotulo, Icone }) => (
                      <li
                        key={rotulo}
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-noite px-3 py-1 text-sm font-bold"
                      >
                        <Icone className="size-4" aria-hidden="true" />
                        {rotulo}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-2 space-y-1.5">
                    {inclui.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-base">
                        <Check className="mt-1 size-4 shrink-0 text-circo" aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </details>

                <div className="mt-auto pt-1">
                  <ShinyButton href={linkWhatsAppProduto(pacote.nome, pacote.fotoReal)} externo className="w-full">
                    <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
                    Quero<span className="hidden md:inline"> este pacote</span>
                  </ShinyButton>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Show avulso */}
          <Reveal className="h-full" delay={0.06}>
            <article className="ingresso ingresso-ouro flex h-full w-full flex-col overflow-hidden">
              <div className="relative aspect-[2/3] w-full border-b-2 border-noite bg-[#38b6ff] md:aspect-[4/3]">
                <CapaRotativa fotos={FOTOS_CARD_AVULSO} alt={altProduto(avulso)} />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-2.5 md:gap-3 md:p-5">
                <div className="flex flex-col items-start gap-2 md:flex-row md:flex-wrap md:items-center md:justify-between">
                  <h3 className="font-display text-base leading-tight md:text-xl">{avulso.nome} avulso</h3>
                  <EtiquetaPreco produto={avulso} />
                </div>

                <details className="group">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 py-1 text-base font-bold underline decoration-circo decoration-2 underline-offset-4 focus-visible:outline-none">
                    <span>Ver o que inclui</span>
                  </summary>
                  <ul className="mt-2 space-y-1.5">
                    {avulso.detalhes.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-base">
                        <Check className="mt-1 size-4 shrink-0 text-circo" aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </details>

                <div className="mt-auto pt-1">
                  <Button asChild variant="circo" size="grande" className="w-full">
                    <a href={linkWhatsAppProduto(avulso.nome, avulso.fotoReal)} target="_blank" rel="noopener noreferrer">
                      <MessageCircle aria-hidden="true" />
                      Quero<span className="hidden md:inline"> o show de mágica</span>
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal>
          <h3 className="mt-10 font-display text-xl leading-tight md:text-2xl">Fotos do mágico André</h3>
          <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4" aria-label="Fotos do mágico André">
            {FOTOS_GALERIA.map((foto, i) => (
              <li key={foto} className="ingresso relative aspect-[3/4] overflow-hidden">
                <Image
                  src={foto}
                  alt={`Mágico André em show, foto ${i + 1}`}
                  fill
                  sizes="(min-width: 768px) 20vw, 50vw"
                  className="object-cover"
                  loading="lazy"
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/** Fotos do mágico André (public/fotos/magica). */
const FOTOS_MAGICA = Array.from({ length: 10 }, (_, i) => `/fotos/magica/magica-${String(i + 1).padStart(2, "0")}.jpg`);

/** Galeria: só as fotos de roupa azul e vermelha que não são capa dos cards (coelho = 04, varinha = 05). */
const FOTOS_GALERIA = FOTOS_MAGICA.filter((_, i) => i >= 5);

/** Capa dos cards de mágica: começa com a foto do coelho e troca ao clicar. */
const FOTOS_CARD_PACOTE = ["/fotos/magica/capa-coelho.jpg", ...FOTOS_MAGICA];
const FOTOS_CARD_AVULSO = ["/fotos/magica/capa-varinha.jpg", ...FOTOS_MAGICA];
