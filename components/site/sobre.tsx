import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";
import { linkWhatsApp } from "@/lib/whatsapp";
import { ShinyButton } from "@/components/ui/shiny-button";
import { Reveal } from "@/components/site/reveal";
import { Toldo } from "@/components/site/toldo";

export function Sobre() {
  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="tema-claro bg-creme text-tinta">
      <Toldo />
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pb-10 pt-6 md:grid-cols-2 md:gap-14 md:pb-16 md:pt-10">
        <Reveal>
          <div className="ingresso relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden md:aspect-[4/5] md:max-w-none">
            <Image
              src="/fotos/produtos/guerra-de-cotonete.jpg"
              alt="André segurando as hastes infláveis do brinquedo Guerra de Cotonete, montado na rua para uma festa"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[50%_30%]"
            />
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

      <div className="mx-auto max-w-6xl px-4 pb-10 md:pb-16">
        <ul className="grid grid-cols-3 gap-3 md:gap-5" aria-label="Fotos do André">
          {FOTOS_ANDRE.map((foto, i) => (
            <li key={foto} className="ingresso relative aspect-[3/4] overflow-hidden">
              <Image
                src={foto}
                alt={`André Animação, foto ${i + 1}`}
                fill
                sizes="(min-width: 768px) 30vw, 33vw"
                className="object-cover"
                loading="lazy"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Fotos do André com a camiseta da marca (public/fotos/andre). */
const FOTOS_ANDRE = ["/fotos/andre/andre-01.jpg", "/fotos/andre/andre-02.jpg", "/fotos/andre/andre-03.jpg"];
