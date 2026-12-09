"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { altProduto, type Produto } from "@/lib/produtos-tipos";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const INICIAL = 8;

export function Galeria({ fotos }: { fotos: (Produto & { fotoReal: string })[] }) {
  const [todas, setTodas] = useState(false);
  const [indice, setIndice] = useState<number | null>(null);
  const [aberto, setAberto] = useState(false);

  const visiveis = todas ? fotos : fotos.slice(0, INICIAL);
  const atual = indice !== null ? fotos[indice] : null;

  const abrir = (i: number) => {
    setIndice(i);
    setAberto(true);
  };
  const ir = (delta: number) => setIndice((i) => (i === null ? i : (i + delta + fotos.length) % fotos.length));

  return (
    <>
      <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {visiveis.map((f, i) => (
          <li key={f.id}>
            <button
              type="button"
              onClick={() => abrir(i)}
              aria-haspopup="dialog"
              className="group relative block aspect-square w-full overflow-hidden rounded-lg border-2 border-noite bg-creme"
            >
              <Image
                src={f.fotoReal}
                alt={altProduto(f)}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
              />
              <span className="sr-only">Ampliar foto</span>
            </button>
          </li>
        ))}
      </ul>

      {!todas && fotos.length > INICIAL && (
        <div className="mt-5 flex justify-center">
          <Button variant="contorno" size="grande" onClick={() => setTodas(true)} className="w-full sm:w-auto">
            Ver mais fotos
          </Button>
        </div>
      )}

      <Dialog open={aberto} onOpenChange={setAberto}>
        {atual && (
          <DialogContent
            modo="tela"
            aria-describedby="galeria-descricao"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") ir(1);
              if (e.key === "ArrowLeft") ir(-1);
            }}
          >
            <div className="relative h-[68svh] w-full max-w-4xl">
              <Image
                src={atual.fotoReal}
                alt={altProduto(atual)}
                fill
                sizes="(min-width: 1024px) 56rem, 100vw"
                className="object-contain"
              />
            </div>
            <DialogTitle className="mt-3 text-center font-display text-lg text-creme">
              {atual.nome}
            </DialogTitle>
            <DialogDescription id="galeria-descricao" className="sr-only">
              Foto ampliada. Use as setas ou os botões para ver as outras fotos.
            </DialogDescription>
            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() => ir(-1)}
                aria-label="Foto anterior"
                className="tema-escuro inline-flex size-12 items-center justify-center rounded-full border-2 border-creme bg-noite text-creme hover:bg-circo"
              >
                <ChevronLeft className="size-7" aria-hidden="true" />
              </button>
              <span className="min-w-16 text-center text-base text-creme-suave" aria-hidden="true">
                {(indice ?? 0) + 1} / {fotos.length}
              </span>
              <button
                type="button"
                onClick={() => ir(1)}
                aria-label="Próxima foto"
                className="tema-escuro inline-flex size-12 items-center justify-center rounded-full border-2 border-creme bg-noite text-creme hover:bg-circo"
              >
                <ChevronRight className="size-7" aria-hidden="true" />
              </button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
