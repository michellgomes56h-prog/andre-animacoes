import { getImageProps } from "next/image";
import { MessageCircle, Star } from "lucide-react";
import { SITE } from "@/lib/site";
import { linkWhatsApp } from "@/lib/whatsapp";
import { ShinyButton } from "@/components/ui/shiny-button";
import { Estrelas } from "@/components/site/estrelas";

const ALT_HERO = "André, mágico e animador de festas, de cartola e terno preto, cumprimentando o público";

export function Hero() {
  const comum = { alt: ALT_HERO, sizes: "100vw", quality: 75 } as const;
  const {
    props: { srcSet: srcSetDesktop },
  } = getImageProps({ ...comum, src: "/fotos/hero/hero-desktop-horizontal.jpg", width: 1672, height: 941 });
  const {
    props: { srcSet: srcSetMobile, ...imgProps },
  } = getImageProps({ ...comum, src: "/fotos/hero/hero-mobile-luz.jpg", width: 1000, height: 1500 });

  return (
    <section
      id="inicio"
      className="tema-escuro relative isolate min-h-[88svh] overflow-hidden bg-noite md:min-h-[min(100svh,50rem)]"
    >
      {/* Foto do André (fundo quase preto). A hero NÃO é lazy. */}
      <picture className="absolute inset-x-0 top-[7svh] z-[-30] block h-[74svh] [mask-image:linear-gradient(to_bottom,transparent,#000_14%)] md:[mask-image:none] [filter:brightness(1.1)_saturate(1.15)] md:inset-0 md:top-0 md:h-full md:[filter:none]">
        <source media="(min-width: 768px)" srcSet={srcSetDesktop} />
        <img
          {...imgProps}
          srcSet={srcSetMobile}
          alt={ALT_HERO}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[50%_0%] md:object-[100%_30%]"
        />
      </picture>

      {/* Camada azul-noite em "screen": o fundo quase preto da foto vira azul, sem apagar o terno (o `lighten` apagava) */}
      <div aria-hidden="true" className="absolute inset-0 z-[-25] bg-noite mix-blend-screen max-md:hidden" />

      {/* Holofote: cone de luz vindo de cima, sobre o André */}
      <div aria-hidden="true" className="holofote absolute inset-x-0 top-0 z-[-20] h-[78%] mix-blend-screen max-md:hidden" />

      <Estrelas variante="hero" />

      {/* Degradê azul-noite: abre espaço para o texto */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-noite via-noite/90 via-[34%] to-transparent to-[62%] md:bg-gradient-to-r md:from-noite md:via-noite/80 md:via-[36%] md:to-transparent md:to-[68%]"
      />

      <div className="relative mx-auto flex min-h-[88svh] max-w-6xl flex-col justify-end px-4 pb-8 pt-20 md:min-h-[min(100svh,50rem)] md:justify-center md:pb-16">
        <div className="max-w-xl">
          <a
            href={SITE.avaliacaoGoogle}
            target="_blank"
            rel="noopener noreferrer"
            className="saida-da-cartola mb-4 inline-flex min-h-11 items-center gap-2 self-start rounded-full border-2 border-ouro bg-noite/70 px-4 text-base font-bold text-creme hover:bg-noite focus-visible:outline-none"
            style={{ "--atraso": "40ms" } as React.CSSProperties}
          >
            <Star className="size-5 fill-ouro text-ouro" aria-hidden="true" />
            Avaliar no Google
          </a>
          <h1
            className="font-display saida-da-cartola text-[1.75rem] leading-[1.18] text-creme [text-wrap:balance] sm:text-4xl lg:text-5xl"
            style={{ "--atraso": "100ms" } as React.CSSProperties}
          >
            Recreação, brinquedos infláveis e show de mágica
          </h1>
          <p
            className="saida-da-cartola mt-3 text-base leading-snug text-creme/90 sm:text-lg"
            style={{ "--atraso": "240ms" } as React.CSSProperties}
          >
            Festa completa para as crianças, do pula-pula à mágica.
          </p>
          <div className="saida-da-cartola mt-5" style={{ "--atraso": "380ms" } as React.CSSProperties}>
            <ShinyButton href={linkWhatsApp()} externo className="w-full sm:w-auto">
              <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
              Pedir orçamento no WhatsApp
            </ShinyButton>
          </div>
        </div>
      </div>
    </section>
  );
}
