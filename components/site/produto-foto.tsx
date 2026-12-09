"use client";

import { useState } from "react";
import Image from "next/image";
import { altProduto, type Produto } from "@/lib/produtos-tipos";
import { cn } from "@/lib/utils";

/**
 * Foto real x ilustração.
 * - Sem `fotoIlustracao`: mostra a foto real direto.
 * - Com `fotoIlustracao`: mostra a ilustração com a etiqueta "Ilustração" e permite "Ver foto real".
 * - Sem foto nenhuma (ex.: Pacote Recrear): mostra o nome do produto no lugar.
 */
export function useFotoProduto(produto: Produto) {
  const temIlustracao = Boolean(produto.fotoIlustracao);
  const [real, setReal] = useState(!temIlustracao);
  return {
    temIlustracao,
    real,
    alternar: () => setReal((r) => !r),
    src: real || !produto.fotoIlustracao ? produto.fotoReal : produto.fotoIlustracao,
  };
}

interface ProdutoFotoProps {
  produto: Produto;
  src?: string;
  /** true quando `src` é a ilustração (mostra a etiqueta). */
  ilustracao: boolean;
  sizes: string;
  className?: string;
  imgClassName?: string;
  prioridade?: boolean;
}

export function ProdutoFoto({ produto, src, ilustracao, sizes, className, imgClassName, prioridade }: ProdutoFotoProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {src ? (
        <Image
          src={src}
          alt={ilustracao ? `Ilustração: ${altProduto(produto)}` : altProduto(produto)}
          fill
          sizes={sizes}
          loading={prioridade ? "eager" : "lazy"}
          className={cn("object-cover", imgClassName)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center p-4 text-center">
          <span className="font-display text-lg leading-tight text-noite">{produto.nome}</span>
        </div>
      )}
      {ilustracao && (
        <span className="absolute left-2 top-2 rounded-full bg-noite px-2.5 py-1 text-sm font-bold text-creme">
          Ilustração
        </span>
      )}
    </div>
  );
}
