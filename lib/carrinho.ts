import { SITE, SITE_URL } from "@/lib/site";
import { formatarPreco, textoPreco, type Produto } from "@/lib/produtos-tipos";

export interface ItemCarrinho {
  id: string;
  nome: string;
  /** Preço unitário, ou null quando é "a combinar" (sem preço, ou com variantes). */
  preco: number | null;
  precoTexto: string;
  fotoReal?: string;
  qtd: number;
}

export function itemDoProduto(p: Produto): ItemCarrinho {
  const { prefixo, valor } = textoPreco(p);
  const preco = p.variantes?.length || p.preco == null ? null : p.preco;
  return {
    id: p.id,
    nome: p.nome,
    preco,
    precoTexto: prefixo ? `${prefixo} ${valor}` : valor,
    fotoReal: p.fotoReal,
    qtd: 1,
  };
}

export function totalPedido(itens: ItemCarrinho[]) {
  const valor = itens.reduce((soma, i) => soma + (i.preco != null ? i.preco * i.qtd : 0), 0);
  const aCombinar = itens.some((i) => i.preco == null);
  return { valor, aCombinar };
}

/** Texto que vai para o WhatsApp do André: itens, total estimado e as fotos. */
export function mensagemPedido(itens: ItemCarrinho[]): string {
  if (itens.length === 0) return SITE.whatsappMensagem;

  const linhas: string[] = ["Olá André, vim pelo site e quero orçar este pedido:", ""];
  for (const i of itens) {
    const preco =
      i.preco != null
        ? `${formatarPreco(i.preco)}${i.qtd > 1 ? " cada" : ""}`
        : i.precoTexto;
    linhas.push(`${i.qtd}x ${i.nome} (${preco})`);
  }

  const { valor, aCombinar } = totalPedido(itens);
  linhas.push("");
  if (valor > 0) {
    linhas.push(`Total estimado: ${formatarPreco(valor)}${aCombinar ? " + itens a combinar" : ""}`);
  } else {
    linhas.push("Valores a combinar.");
  }

  const comFoto = itens.filter((i) => i.fotoReal);
  if (comFoto.length > 0) {
    linhas.push("", "Fotos:", ...comFoto.map((i) => `${i.nome}: ${SITE_URL}${i.fotoReal}`));
  }
  return linhas.join("\n");
}
