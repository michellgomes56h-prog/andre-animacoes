import { Clock, MessageCircle } from "lucide-react";
import { INSTAGRAM_URL, SITE } from "@/lib/site";
import { linkWhatsApp } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { InstagramIcon } from "@/components/ui/icons";
import { ShinyButton } from "@/components/ui/shiny-button";
import { Reveal } from "@/components/site/reveal";
import { Toldo } from "@/components/site/toldo";

export function Contato() {
  return (
    <section id="contato" aria-labelledby="titulo-contato" className="tema-claro bg-creme-2 text-tinta">
      <Toldo />
      <Reveal className="mx-auto max-w-xl px-4 pb-10 pt-6 text-center md:pb-16 md:pt-10">
        <h2 id="titulo-contato" className="font-display text-[1.625rem] leading-tight md:text-4xl">
          Vamos montar a sua festa?
        </h2>
        <p className="mt-2 text-base text-tinta-suave">Peça seu orçamento agora, é só chamar.</p>

        <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
          <ShinyButton href={linkWhatsApp()} externo>
            <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
            Chamar no WhatsApp
          </ShinyButton>
          <Button asChild variant="contorno" size="grande" className="min-h-12">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <InstagramIcon className="size-5" />
              @{SITE.instagram}
            </a>
          </Button>
        </div>

        <p className="mt-5 text-xl font-extrabold">
          <a href={`tel:+${SITE.whatsappNumero}`} className="inline-flex min-h-11 items-center rounded-md underline underline-offset-4">
            {SITE.whatsappExibicao}
          </a>
        </p>
        <p className="inline-flex items-center gap-2 text-base text-tinta-suave">
          <Clock className="size-4" aria-hidden="true" />
          {SITE.horario}
        </p>
      </Reveal>
    </section>
  );
}
