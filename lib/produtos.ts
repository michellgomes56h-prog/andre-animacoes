import "server-only";
import dados from "@/data/produtos.json";
import type { Categoria, Produto, Variante } from "@/lib/produtos-tipos";

export type { Categoria, Produto, Variante };

/**
 * Dados dos produtos. SÓ servidor: o JSON tem `observacao_interna` (notas para o dev),
 * que nunca pode chegar ao navegador. Componentes de cliente importam de "@/lib/produtos-tipos".
 */
interface ProdutoBruto {
  id: string;
  nome: string;
  categoria: string;
  preco: number | null;
  idade: string | null;
  detalhes: string[];
  foto_real?: string;
  foto_ilustracao?: string;
  variantes?: Variante[];
  observacao_interna?: string;
}

export const CATEGORIA_MAGICA = "magica";

export const categorias: Categoria[] = dados.categorias.map((c) => ({
  id: c.id,
  nome: c.nome,
}));

export const produtos: Produto[] = (dados.produtos as ProdutoBruto[]).map((p) => ({
  id: p.id,
  nome: p.nome,
  categoria: p.categoria,
  preco: p.preco,
  idade: p.idade,
  detalhes: p.detalhes,
  fotoReal: p.foto_real,
  ...(p.foto_ilustracao ? { fotoIlustracao: p.foto_ilustracao } : {}),
  ...(p.variantes ? { variantes: p.variantes } : {}),
}));

/** Vitrine: tudo, menos Show de Mágica (que tem seção própria). */
export const categoriasVitrine = categorias.filter((c) => c.id !== CATEGORIA_MAGICA);
export const produtosVitrine = produtos.filter((p) => p.categoria !== CATEGORIA_MAGICA);

export function produtoPorId(id: string): Produto {
  const p = produtos.find((x) => x.id === id);
  if (!p) throw new Error(`Produto não encontrado: ${id}`);
  return p;
}

