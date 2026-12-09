/**
 * Depoimentos REAIS enviados pelo André. Enquanto estiver vazio (ou
 * SITE.mostrarDepoimentos === false), a seção NÃO aparece. Nunca preencha com exemplos.
 */
export interface Depoimento {
  texto: string;
  autor: string;
  detalhe?: string; // ex.: "Festa de 5 anos"
}

export const DEPOIMENTOS: Depoimento[] = [];
