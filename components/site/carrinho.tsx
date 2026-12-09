"use client";

import { useState, useSyncExternalStore } from "react";
import { Minus, MessageCircle, Plus, ShoppingBag, X } from "lucide-react";
import { formatarPreco, type Produto } from "@/lib/produtos-tipos";
import { itemDoProduto, mensagemPedido, totalPedido, type ItemCarrinho } from "@/lib/carrinho";
import { linkWhatsApp } from "@/lib/whatsapp";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ShinyButton } from "@/components/ui/shiny-button";

/* ───────── Armazenamento do pedido (no próprio navegador, sem servidor) ───────── */

const CHAVE = "andre-pedido-v1";
const VAZIO: ItemCarrinho[] = [];
const ouvintes = new Set<() => void>();
let raw: string | null | undefined;
let valor: ItemCarrinho[] = VAZIO;

function lerStorage(): string | null | undefined {
  try {
    return window.localStorage.getItem(CHAVE);
  } catch {
    return undefined; // armazenamento indisponível (ex.: navegação privada): usa a memória
  }
}

function interpretar(s: string | null): ItemCarrinho[] {
  if (!s) return VAZIO;
  try {
    const v = JSON.parse(s);
    return Array.isArray(v) ? (v as ItemCarrinho[]) : VAZIO;
  } catch {
    return VAZIO;
  }
}

function getSnapshot(): ItemCarrinho[] {
  const atual = lerStorage();
  if (atual === undefined) return valor;
  if (atual !== raw) {
    raw = atual;
    valor = interpretar(atual);
  }
  return valor;
}

function getServerSnapshot(): ItemCarrinho[] {
  return VAZIO;
}

function subscribe(cb: () => void) {
  ouvintes.add(cb);
  const aoMudarOutraAba = (e: StorageEvent) => {
    if (e.key === CHAVE || e.key === null) cb();
  };
  window.addEventListener("storage", aoMudarOutraAba);
  return () => {
    ouvintes.delete(cb);
    window.removeEventListener("storage", aoMudarOutraAba);
  };
}

function gravar(novo: ItemCarrinho[]) {
  const texto = JSON.stringify(novo);
  valor = novo;
  raw = texto;
  try {
    window.localStorage.setItem(CHAVE, texto);
  } catch {
    /* sem armazenamento: o pedido fica só nesta página */
  }
  ouvintes.forEach((l) => l());
}

export function useCarrinho() {
  const itens = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return {
    itens,
    quantidade: itens.reduce((soma, i) => soma + i.qtd, 0),
    adicionar(produto: Produto) {
      const atuais = getSnapshot();
      const existe = atuais.find((i) => i.id === produto.id);
      gravar(
        existe
          ? atuais.map((i) => (i.id === produto.id ? { ...i, qtd: i.qtd + 1 } : i))
          : [...atuais, itemDoProduto(produto)],
      );
    },
    mudarQtd(id: string, delta: number) {
      gravar(
        getSnapshot()
          .map((i) => (i.id === id ? { ...i, qtd: i.qtd + delta } : i))
          .filter((i) => i.qtd > 0),
      );
    },
    remover(id: string) {
      gravar(getSnapshot().filter((i) => i.id !== id));
    },
    limpar() {
      gravar(VAZIO);
    },
  };
}

/* ───────── Botão do cabeçalho + painel do pedido ───────── */

export function CarrinhoBotao() {
  const [aberto, setAberto] = useState(false);
  const { itens, quantidade, mudarQtd, remover, limpar } = useCarrinho();
  const total = totalPedido(itens);
  const link = linkWhatsApp(mensagemPedido(itens));

  return (
    <>
      <button
        type="button"
        onClick={() => setAberto(true)}
        aria-label={`Abrir meu pedido, ${quantidade} ${quantidade === 1 ? "item" : "itens"}`}
        className="relative inline-flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-creme text-creme transition-colors hover:bg-creme hover:text-noite"
      >
        <ShoppingBag className="size-5" aria-hidden="true" />
        {quantidade > 0 && (
          <span
            aria-hidden="true"
            className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-noite bg-circo px-1 text-xs font-extrabold leading-none text-creme"
          >
            {quantidade}
          </span>
        )}
      </button>

      <Dialog open={aberto} onOpenChange={setAberto}>
        <DialogContent aria-describedby="pedido-descricao">
          <div className="space-y-4 p-5 md:p-6">
            <DialogTitle className="font-display text-2xl leading-tight">Meu pedido</DialogTitle>
            <DialogDescription id="pedido-descricao" className="text-base text-tinta-suave">
              Monte o pedido e envie para o André pelo WhatsApp. Ele confirma valores e data com você.
            </DialogDescription>

            {itens.length === 0 ? (
              <p className="rounded-lg border-2 border-noite p-4 text-base">
                Seu pedido está vazio. Escolha os brinquedos e toque em &ldquo;Adicionar&rdquo;.
              </p>
            ) : (
              <>
                <ul className="divide-y-2 divide-noite/15 rounded-lg border-2 border-noite">
                  {itens.map((i) => (
                    <li key={i.id} className="flex items-center gap-2 p-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-base font-extrabold leading-tight">{i.nome}</p>
                        <p className="text-sm text-tinta-suave">
                          {i.preco != null ? formatarPreco(i.preco) : i.precoTexto}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => mudarQtd(i.id, -1)}
                        aria-label={`Diminuir ${i.nome}`}
                        className="inline-flex size-11 items-center justify-center rounded-full border-2 border-noite hover:bg-noite hover:text-creme"
                      >
                        <Minus className="size-4" aria-hidden="true" />
                      </button>
                      <span className="w-6 text-center text-base font-extrabold" aria-live="polite">
                        {i.qtd}
                      </span>
                      <button
                        type="button"
                        onClick={() => mudarQtd(i.id, 1)}
                        aria-label={`Aumentar ${i.nome}`}
                        className="inline-flex size-11 items-center justify-center rounded-full border-2 border-noite hover:bg-noite hover:text-creme"
                      >
                        <Plus className="size-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => remover(i.id)}
                        aria-label={`Remover ${i.nome}`}
                        className="inline-flex size-11 items-center justify-center rounded-full text-circo hover:bg-circo/10"
                      >
                        <X className="size-5" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>

                <p className="text-lg font-extrabold">
                  {total.valor > 0 ? `Total estimado: ${formatarPreco(total.valor)}` : "Valores a combinar"}
                  {total.valor > 0 && total.aCombinar && (
                    <span className="block text-base font-semibold text-tinta-suave">+ itens a combinar</span>
                  )}
                </p>

                <ShinyButton href={link} externo className="w-full">
                  <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
                  Enviar pedido no WhatsApp
                </ShinyButton>

                <button
                  type="button"
                  onClick={limpar}
                  className="inline-flex min-h-11 w-full items-center justify-center text-base font-bold underline underline-offset-4"
                >
                  Esvaziar pedido
                </button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
