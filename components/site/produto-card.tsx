"use client";

import { MessageCircle, Plus } from "lucide-react";
import { useCarrinho } from "@/components/site/carrinho";
import type { Produto } from "@/lib/produtos-tipos";
import { linkWhatsAppProduto } from "@/lib/whatsapp";
import { ProdutoFoto, useFotoProduto } from "@/components/site/produto-foto";
import { EtiquetaPreco } from "@/components/site/etiqueta-preco";

interface ProdutoCardProps {
  produto: Produto;
  onAbrir: (p: Produto) => void;
}

/**
 * Card-ingresso compacto (2 por fila no celular). O nome é um botão "esticado" (::after cobre o card),
 * então o card inteiro abre o painel e há um único ponto de foco para os detalhes.
 */
export function ProdutoCard({ produto, onAbrir }: ProdutoCardProps) {
  const foto = useFotoProduto(produto);
  const { adicionar } = useCarrinho();

  return (
    <article className="ingresso relative flex h-full flex-col overflow-hidden">
      <div className="relative border-b-2 border-noite">
        <ProdutoFoto
          produto={produto}
          src={foto.src}
          ilustracao={foto.temIlustracao && !foto.real}
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="aspect-square w-full bg-creme-2"
        />
        {foto.temIlustracao && (
          <button
            type="button"
            onClick={foto.alternar}
            className="absolute bottom-2 left-2 z-10 inline-flex min-h-11 items-center rounded-full bg-noite px-3.5 text-sm font-bold text-creme"
          >
            {foto.real ? "Ver ilustração" : "Ver foto real"}
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-2.5">
        <h3 className="text-base font-extrabold leading-tight text-tinta">
          <button
            type="button"
            onClick={() => onAbrir(produto)}
            aria-haspopup="dialog"
            className="text-left after:absolute after:inset-0 after:content-['']"
          >
            {produto.nome}
            <span className="sr-only">. Ver detalhes</span>
          </button>
        </h3>
        {produto.idade && <p className="text-sm leading-tight text-tinta-suave">{produto.idade}</p>}
        <div className="mt-auto pt-1.5">
          <EtiquetaPreco produto={produto} />
        </div>
        <a
          href={linkWhatsAppProduto(produto.nome, produto.fotoReal)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Quero este: ${produto.nome} (WhatsApp)`}
          className="relative z-10 mt-1.5 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border-2 border-noite bg-creme px-2 text-base font-extrabold text-noite transition-colors hover:bg-noite hover:text-creme"
        >
          <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
          Quero este
        </a>
        <button
          type="button"
          onClick={() => adicionar(produto)}
          aria-label={`Adicionar ${produto.nome} ao pedido`}
          className="relative z-10 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border-2 border-circo bg-circo px-2 text-base font-extrabold text-creme transition-colors hover:border-circo-escuro hover:bg-circo-escuro"
        >
          <Plus className="size-4 shrink-0" aria-hidden="true" />
          Adicionar
        </button>
      </div>
    </article>
  );
}
