import { ExternalLink, MapPin, MessageCircle } from "lucide-react";
import { MAPS_EMBED_URL, MAPS_OPEN_URL, SITE, cidadeConfirmada } from "@/lib/site";
import { linkWhatsApp } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { ShinyButton } from "@/components/ui/shiny-button";
import { Reveal } from "@/components/site/reveal";

export function OndeAtendemos() {
  return (
    <section id="onde-atendemos" aria-labelledby="titulo-onde" className="tema-claro bg-creme text-tinta">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
        <Reveal>
          <h2 id="titulo-onde" className="font-display flex items-center gap-2.5 text-[1.625rem] leading-tight md:text-4xl">
            <MapPin className="size-6 shrink-0 text-circo md:size-8" aria-hidden="true" />
            Onde atendemos
          </h2>
        </Reveal>

        {MAPS_EMBED_URL ? (
          <Reveal className="mt-4">
            <p className="mb-3 max-w-xl text-base">
              {cidadeConfirmada
                ? `Atendemos ${SITE.cidade} e região. Consulte sua região pelo WhatsApp.`
                : "Consulte sua região pelo WhatsApp."}
            </p>
            <div className="ingresso aspect-[4/3] w-full overflow-hidden md:aspect-[16/7]">
              <iframe
                src={MAPS_EMBED_URL}
                title={`Mapa da região atendida: ${SITE.mapaQuery}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              {MAPS_OPEN_URL && (
                <Button asChild variant="circo" size="grande">
                  <a href={MAPS_OPEN_URL} target="_blank" rel="noopener noreferrer">
                    <ExternalLink aria-hidden="true" />
                    Abrir no Google Maps
                  </a>
                </Button>
              )}
              <Button asChild variant="contorno" size="grande">
                <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" />
                  Falar no WhatsApp
                </a>
              </Button>
            </div>
          </Reveal>
        ) : (
          <Reveal className="mt-4" delay={0.04}>
            <div className="ingresso flex flex-col gap-3 p-4 md:max-w-xl md:p-5">
              <p className="text-base">Consulte sua região pelo WhatsApp.</p>
              <ShinyButton
                href={linkWhatsApp("Olá André, vim pelo site e quero saber se atendem a minha região.")}
                externo
                className="w-full sm:w-auto"
              >
                <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
                Consultar minha região
              </ShinyButton>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
