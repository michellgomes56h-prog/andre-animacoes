// Tipos e helpers PUROS (sem os dados): seguros para componentes de cliente.

export interface Variante {
  nome: string;
  preco: number;
}

/** Produto como o SITE enxerga. `observacao_interna` é descartado de propósito. */
export interface Produto {
  id: string;
  nome: string;
  categoria: string;
  preco: number | null;
  idade: string | null;
  detalhes: string[];
  fotoReal?: string; // ausente = produto ainda sem foto (mostra o nome no lugar)
  fotoIlustracao?: string;
  variantes?: Variante[];
}

export interface Categoria {
  id: string;
  nome: string;
}

function milhar(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function formatarPreco(n: number): string {
  return `R$ ${milhar(n)}`;
}

/** Texto de preço do card: "R$ 300", "a partir de R$ 500" ou "Consulte valores". */
export function textoPreco(p: Pick<Produto, "preco" | "variantes">): {
  prefixo: string | null;
  valor: string;
} {
  if (p.variantes && p.variantes.length > 0) {
    const menor = Math.min(...p.variantes.map((v) => v.preco));
    return { prefixo: "a partir de", valor: formatarPreco(menor) };
  }
  if (p.preco == null) return { prefixo: null, valor: "Consulte valores" };
  return { prefixo: null, valor: formatarPreco(p.preco) };
}

/** `alt` descritivo, sem nomes de personagens. */
export function altProduto(p: Pick<Produto, "nome" | "categoria">): string {
  if (p.categoria === "magica") return `${p.nome} com o mágico André`;
  if (p.categoria === "recreacao") return `${p.nome} para festa infantil`;
  return `${p.nome}, brinquedo para locação em festas`;
}
