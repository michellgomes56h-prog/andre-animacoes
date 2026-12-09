"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Categoria, Produto } from "@/lib/produtos-tipos";
import { EVENTO_FILTRO, FILTRO_TODOS } from "@/lib/filtro";
import { cn } from "@/lib/utils";
import { ProdutoCard } from "@/components/site/produto-card";
import { ProdutoSheet } from "@/components/site/produto-sheet";

interface BrinquedosProps {
  categorias: Categoria[];
  produtos: Produto[];
}

export function Brinquedos({ categorias, produtos }: BrinquedosProps) {
  const [categoria, setCategoria] = useState<string>(FILTRO_TODOS);
  const [selecionado, setSelecionado] = useState<Produto | null>(null);
  const [aberto, setAberto] = useState(false);
  const faixaRef = useRef<HTMLDivElement>(null);

  const idsValidos = categorias.map((c) => c.id);

  /** Links externos à vitrine (serviços, rodapé) escolhem o filtro por evento. */
  useEffect(() => {
    const aoFiltrar = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      setCategoria(id === FILTRO_TODOS || idsValidos.includes(id) ? id : FILTRO_TODOS);
    };
    window.addEventListener(EVENTO_FILTRO, aoFiltrar);
    return () => window.removeEventListener(EVENTO_FILTRO, aoFiltrar);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Mantém o chip ativo visível na fileira rolável. */
  useEffect(() => {
    const faixa = faixaRef.current;
    const chip = faixa?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!faixa || !chip) return;
    const alvo = chip.offsetLeft - (faixa.clientWidth - chip.offsetWidth) / 2;
    faixa.scrollTo({ left: Math.max(0, alvo), behavior: "auto" });
  }, [categoria]);

  const visiveis = categoria === FILTRO_TODOS ? produtos : produtos.filter((p) => p.categoria === categoria);

  const abrir = useCallback((p: Produto) => {
    setSelecionado(p);
    setAberto(true);
  }, []);

  const chips = [{ id: FILTRO_TODOS, nome: "Todos" }, ...categorias];

  return (
    <>
      {/* Filtros: fileira rolável na horizontal, fixa logo abaixo do cabeçalho */}
      <div className="sticky top-14 z-30 -mx-4 border-b-2 border-noite bg-creme md:static md:mx-0 md:border-0">
        <div
          ref={faixaRef}
          role="group"
          aria-label="Filtrar brinquedos por categoria"
          className="rolagem-horizontal flex gap-2 overflow-x-auto px-4 py-2 md:px-0 md:pt-0"
        >
          {chips.map((c) => {
            const ativo = c.id === categoria;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={ativo}
                onClick={() => setCategoria(c.id)}
                className={cn(
                  "inline-flex min-h-11 min-w-14 shrink-0 items-center justify-center rounded-full border-2 px-4 text-base font-extrabold transition-colors",
                  ativo
                    ? "border-circo bg-circo text-creme"
                    : "border-noite bg-creme text-noite hover:bg-creme-2",
                )}
              >
                {c.nome}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-3 text-sm text-tinta-suave" aria-live="polite">
        Mostrando {visiveis.length} de {produtos.length} itens
      </p>

      <ul
        key={categoria}
        className="mt-2 grid grid-cols-2 gap-3 pb-1 duration-300 animate-in fade-in motion-reduce:animate-none md:grid-cols-3 md:gap-5 lg:grid-cols-4"
      >
        {visiveis.map((p) => (
          <li key={p.id}>
            <ProdutoCard produto={p} onAbrir={abrir} />
          </li>
        ))}
      </ul>

      <ProdutoSheet produto={selecionado} aberto={aberto} onFechar={() => setAberto(false)} />
    </>
  );
}
