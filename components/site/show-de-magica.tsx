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

        <div className="mt-6 grid gap-5 md:grid-cols-2 md:gap-8">
          {/* Pacote */}
          <Reveal className="h-full">
            <article className="ingresso ingresso-ouro flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[16/10] w-full border-b-2 border-noite">
                {pacote.fotoReal && (
                  <Image
                    src={pacote.fotoReal}
                    alt={altProduto(pacote)}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl leading-tight">{pacote.nome}</h3>
                  <EtiquetaPreco produto={pacote} />
                </div>

                <ul className="flex flex-wrap gap-2" aria-label="Resumo do pacote">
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

                <ul className="space-y-1.5">
                  {inclui.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-base">
                      <Check className="mt-1 size-4 shrink-0 text-circo" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-1">
                  <ShinyButton href={linkWhatsAppProduto(pacote.nome, pacote.fotoReal)} externo className="w-full">
                    <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
                    Quero este pacote
                  </ShinyButton>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Show avulso */}
          <Reveal className="h-full" delay={0.06}>
            <article className="ingresso ingresso-ouro flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[16/10] w-full border-b-2 border-noite bg-[#38b6ff]">
                {avulso.fotoReal && (
                  <Image
                    src={avulso.fotoReal}
                    alt={altProduto(avulso)}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-[50%_35%]"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl leading-tight">{avulso.nome} avulso</h3>
                  <EtiquetaPreco produto={avulso} />
                </div>

                <ul className="space-y-1.5">
                  {avulso.detalhes.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-base">
                      <Check className="mt-1 size-4 shrink-0 text-circo" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-1">
                  <Button asChild variant="circo" size="grande" className="w-full">
                    <a href={linkWhatsAppProduto(avulso.nome, avulso.fotoReal)} target="_blank" rel="noopener noreferrer">
                      <MessageCircle aria-hidden="true" />
                      Quero o show de mágica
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
            {FOTOS_MAGICA.map((foto, i) => (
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
