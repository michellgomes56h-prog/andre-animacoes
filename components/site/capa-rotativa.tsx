"use client";

import { useState } from "react";
import Image from "next/image";

type Props = {
  fotos: string[];
  alt: string;
  className?: string;
  posicao?: string;
};

/**
 * Capa de card com várias fotos: a primeira aparece de início e cada clique troca para a próxima.
 * É um botão de verdade (teclado e leitor de tela), com área de toque de 44px ou mais.
 */
export function CapaRotativa({ fotos, alt, className = "", posicao = "object-center" }: Props) {
  const [indice, setIndice] = useState(0);
  const total = fotos.length;

  return (
    <button
      type="button"
      onClick={() => setIndice((i) => (i + 1) % total)}
      aria-label={`${alt}. Foto ${indice + 1} de ${total}. Toque para ver a próxima`}
      className={`group relative block h-full w-full cursor-pointer overflow-hidden focus-visible:outline-none ${className}`}
    >
      <Image
        key={fotos[indice]}
        src={fotos[indice]}
        alt=""
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className={`object-cover transition-opacity duration-500 ${posicao}`}
        priority={indice === 0}
      />
      <span
        aria-hidden="true"
        className="absolute bottom-2 right-2 rounded-full border-2 border-noite bg-creme px-2.5 py-0.5 text-sm font-bold text-tinta"
      >
        {indice + 1}/{total}
      </span>
    </button>
  );
}
