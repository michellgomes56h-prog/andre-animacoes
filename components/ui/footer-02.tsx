// Adaptado do "Rounded Top Footer" de Hirael <https://hirael.com/blocks/footer/footer-02>
// MIT · Mohammad Shehadeh · https://github.com/MohammadShehadeh/hirael

import { ArrowUp, Clock } from "lucide-react";
import * as React from "react";
import { cn } from "@/lib/utils";
import { INSTAGRAM_URL, SITE } from "@/lib/site";
import { linkWhatsApp } from "@/lib/whatsapp";
import { categoriasVitrine } from "@/lib/produtos";
import { FiltroLink } from "@/components/site/filtro-link";
import { Estrelas } from "@/components/site/estrelas";

interface FooterLink {
  label: string;
  href: string;
  /** Se informado, o link rola até a vitrine e já seleciona essa categoria. */
  categoria?: string;
  externo?: boolean;
}

interface FooterColumn {
  title: string;
  links: readonly FooterLink[];
}

const ENTER =
  "animate-in fade-in slide-in-from-bottom-4 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] fill-mode-both motion-reduce:animate-none";

const stagger = (index: number): React.CSSProperties => ({ animationDelay: `${index * 60}ms` });

const COLUMNS: readonly FooterColumn[] = [
  {
    title: "Serviços",
    links: [
      { label: "Show de Mágica", href: "#magica" },
      { label: "Brinquedos Infláveis", href: "#brinquedos", categoria: "todos" },
      { label: "Recreação", href: "#brinquedos", categoria: "recreacao" },
      { label: "Camas Elásticas", href: "#brinquedos", categoria: "camas-elasticas" },
      { label: "Como funciona", href: "#como-funciona" },
    ],
  },
  {
    title: "Brinquedos",
    links: categoriasVitrine.map((c) => ({ label: c.nome, href: "#brinquedos", categoria: c.id })),
  },
  {
    title: "Contato",
    links: [
      { label: "WhatsApp", href: linkWhatsApp(), externo: true },
      { label: `Instagram @${SITE.instagram}`, href: INSTAGRAM_URL, externo: true },
      { label: SITE.whatsappExibicao, href: `tel:+${SITE.whatsappNumero}` },
      { label: "Avaliar no Google", href: SITE.avaliacaoGoogle, externo: true },
    ],
  },
];

const linkClasse =
  "inline-flex min-h-11 items-center text-base text-muted-foreground transition-colors hover:text-foreground";

const Footer02 = () => {
  return (
    <footer
      data-slot="footer"
      className="tema-escuro relative isolate border-t-2 border-ouro bg-background text-foreground"
    >
      <div data-slot="footer-inner" className="relative mx-auto w-full max-w-[1480px] px-4 py-8 lg:py-14">
        <Estrelas />

        <div className="relative flex flex-col gap-6 lg:flex-row">
          <div data-slot="footer-brand" className={cn(ENTER, "flex flex-col gap-3 lg:w-1/3")}>
            <span className="font-display text-xl text-foreground">{SITE.nome}</span>
            <p className="max-w-xs text-base leading-snug text-muted-foreground">{SITE.slogan}.</p>
            <p className="inline-flex items-center gap-2 text-base text-muted-foreground">
              <Clock className="size-4 text-primary" aria-hidden="true" />
              {SITE.horario}
            </p>
          </div>

          <nav
            data-slot="footer-nav"
            aria-label="Rodapé"
            className="grid flex-1 grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3"
          >
            {COLUMNS.map((col, index) => (
              <div data-slot="footer-column" key={col.title} style={stagger(index + 1)} className={ENTER}>
                <h2 className="font-display text-base text-foreground">{col.title}</h2>
                <ul className="mt-2">
                  {col.links.map((link) => (
                    <li key={`${link.label}-${link.categoria ?? link.href}`}>
                      {link.categoria ? (
                        <FiltroLink categoria={link.categoria} className={linkClasse}>
                          {link.label}
                        </FiltroLink>
                      ) : (
                        <a
                          href={link.href}
                          className={linkClasse}
                          {...(link.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div
          data-slot="footer-meta"
          style={stagger(4)}
          className={cn(
            ENTER,
            "relative mt-6 flex flex-col items-start justify-between gap-3 border-t border-border pt-4",
            "sm:flex-row sm:items-center",
          )}
        >
          <p className="text-base text-muted-foreground">
            © {new Date().getFullYear()} {SITE.nome}. Todos os direitos reservados.
          </p>
          <a href="#inicio" className={cn(linkClasse, "gap-1.5")}>
            <ArrowUp className="size-5" aria-hidden="true" />
            Voltar ao topo
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer02;
