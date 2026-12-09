import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";
import { linkWhatsApp } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { CarrinhoBotao } from "@/components/site/carrinho";

export function Header() {
  return (
    <header className="tema-escuro fixed inset-x-0 top-0 z-50 border-b-2 border-ouro bg-noite">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
        <a
          href="#inicio"
          className="font-display inline-flex min-h-11 items-center text-lg leading-none text-creme sm:text-xl"
        >
          {SITE.nome}
        </a>
        <div className="flex items-center gap-2">
          <CarrinhoBotao />
          <Button asChild className="px-3 sm:px-5">
            <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" aria-label="Chamar no WhatsApp">
              <MessageCircle aria-hidden="true" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
