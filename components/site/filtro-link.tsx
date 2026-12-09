"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { EVENTO_FILTRO } from "@/lib/filtro";

interface FiltroLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick"> {
  /** id da categoria (ou "todos") que a vitrine deve mostrar ao rolar até ela. */
  categoria: string;
  children: ReactNode;
}

/** Link âncora para #brinquedos que também seleciona o filtro da vitrine. */
export function FiltroLink({ categoria, children, ...rest }: FiltroLinkProps) {
  return (
    <a
      {...rest}
      href="#brinquedos"
      onClick={() => window.dispatchEvent(new CustomEvent(EVENTO_FILTRO, { detail: categoria }))}
    >
      {children}
    </a>
  );
}
