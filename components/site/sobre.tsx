import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";
import { linkWhatsApp } from "@/lib/whatsapp";
import { ShinyButton } from "@/components/ui/shiny-button";
import { CapaRotativa } from "@/components/site/capa-rotativa";
import { Reveal } from "@/components/site/reveal";
import { Toldo } from "@/components/site/toldo";

/** Fotos do André com a camiseta da marca (public/fotos/andre). A primeira é a de capa. */
const FOTOS_ANDRE = ["/fotos/andre/andre-01.jpg", "/fotos/andre/andre-02.jpg", "/fotos/andre/andre-03.jpg"];

export function Sobre() {
  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="tema-claro bg-creme text-tinta">
      <Toldo />
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pb-10 pt-6 md:grid-cols-2 md:gap-14 md:pb-16 md:pt-10">
        <Reveal>
          <div className="ingresso relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden md:aspect-[4/5] md:max-w-none">
            <CapaRotativa fotos={FOTOS_ANDRE} alt="Foto do André com a camiseta da Andre Animação" />
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 id="titulo-sobre" className="font-display text-[1.625rem] leading-tight md:text-4xl">
            Sobre o André
          </h2>
          <div className="mt-3 space-y-2 text-base leading-relaxed">
            <p>
              Eu sou o André: mágico e animador de festas infantis. Trabalho com brinquedos infláveis, recreação e show
              de mágica para a festa das crianças ficar completa.
            </p>
            <p>Fale comigo no WhatsApp, a qualquer hora, e peça o seu orçamento.</p>
          </div>
          <div className="mt-5">
            <ShinyButton href={linkWhatsApp()} externo className="w-full sm:w-auto">
              <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
              Falar com o {SITE.nome.split(" ")[0]}
            </ShinyButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
