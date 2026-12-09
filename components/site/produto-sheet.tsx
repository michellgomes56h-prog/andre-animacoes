"use client";

import { Check, MessageCircle } from "lucide-react";
import { formatarPreco, type Produto } from "@/lib/produtos-tipos";
import { linkWhatsAppProduto } from "@/lib/whatsapp";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useCarrinho } from "@/components/site/carrinho";
import { ShinyButton } from "@/components/ui/shiny-button";
import { ProdutoFoto, useFotoProduto } from "@/components/site/produto-foto";
import { EtiquetaPreco } from "@/components/site/etiqueta-preco";

interface ProdutoSheetProps {
  produto: Produto | null;
  aberto: boolean;
  onFechar: () => void;
}

/** Painel de detalhes: bottom sheet no celular, janela centralizada no desktop. */
export function ProdutoSheet({ produto, aberto, onFechar }: ProdutoSheetProps) {
  return (
    <Dialog open={aberto} onOpenChange={(v) => !v && onFechar()}>
      {produto && (
        <DialogContent aria-describedby="sheet-descricao">
          <ConteudoSheet key={produto.id} produto={produto} />
        </DialogContent>
      )}
    </Dialog>
  );
}

function ConteudoSheet({ produto }: { produto: Produto }) {
  const foto = useFotoProduto(produto);
  const { adicionar } = useCarrinho();
  return (
    <div>
      <div className="relative">
        <ProdutoFoto
          produto={produto}
          src={foto.src}
          ilustracao={foto.temIlustracao && !foto.real}
          sizes="(min-width: 768px) 44rem, 100vw"
          className="aspect-[4/3] w-full border-b-2 border-noite bg-creme-2"
          imgClassName="object-contain"
        />
        {foto.temIlustracao && (
          <button
            type="button"
            onClick={foto.alternar}
            className="absolute bottom-3 left-3 z-10 inline-flex min-h-11 items-center rounded-full bg-noite px-4 text-base font-bold text-creme"
          >
            {foto.real ? "Ver ilustração" : "Ver foto real"}
          </button>
        )}
      </div>

      <div className="space-y-4 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 md:px-7 md:pb-7">
        <div>
          <DialogTitle className="font-display text-xl leading-tight text-tinta md:text-3xl">
            {produto.nome}
          </DialogTitle>
          <DialogDescription id="sheet-descricao" className="mt-1 text-base text-tinta-suave">
            {produto.idade ? `Indicado: ${produto.idade}.` : "Peça seu orçamento pelo WhatsApp."}
          </DialogDescription>
        </div>

        <EtiquetaPreco produto={produto} grande />

        {produto.variantes && produto.variantes.length > 0 && (
          <div>
            <h3 className="text-base font-extrabold text-tinta">Opções</h3>
            <ul className="mt-2 divide-y-2 divide-noite/15 rounded-lg border-2 border-noite">
              {produto.variantes.map((v) => (
                <li key={v.nome} className="flex items-center justify-between gap-3 px-4 py-3 text-base">
                  <span className="text-tinta">{v.nome}</span>
                  <span className="shrink-0 font-extrabold text-circo">{formatarPreco(v.preco)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {produto.detalhes.length > 0 && (
          <div>
            <h3 className="text-base font-extrabold text-tinta">Detalhes</h3>
            <ul className="mt-2 space-y-2">
              {produto.detalhes.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-base text-tinta">
                  <Check className="mt-1 size-4 shrink-0 text-circo" aria-hidden="true" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <ShinyButton href={linkWhatsAppProduto(produto.nome, produto.fotoReal)} externo className="w-full">
          <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
          Quero este no WhatsApp
        </ShinyButton>
        <Button variant="contorno" size="grande" className="w-full" onClick={() => adicionar(produto)}>
          Adicionar ao pedido
        </Button>
      </div>
    </div>
  );
}
