/**
 * Dados do negócio. Tudo que aparece no site e é "fato" mora aqui.
 * "PENDENTE" = ainda não confirmado com o André: o site NÃO inventa nada nesses casos.
 */
export const SITE = {
  nome: "André Animação",
  slogan: "Locação de brinquedos, recreação e show de mágica",
  whatsappNumero: "5527992538260",
  whatsappExibicao: "(27) 99253-8260",
  whatsappMensagem: "Olá André, vim pelo site e quero um orçamento!",
  instagram: "andreanimacao",
  horario: "Atendimento 24 horas",
  cidade: "PENDENTE", // confirmar com o André
  mapaQuery: "PENDENTE", // ex.: "Vitória, ES" — só preencher depois de confirmado
  mostrarDepoimentos: false, // ligar só com depoimentos reais (ver lib/depoimentos.ts)
  avaliacaoGoogle: "https://share.google/hWXCq7zUy1WoibywS", // ficha do Google (abre a página para avaliar)
} as const;

/** URL oficial do site (usada em Open Graph / JSON-LD). Defina NEXT_PUBLIC_SITE_URL na Vercel. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://andre-animacoes.vercel.app"
).replace(/\/$/, "");

export const cidadeConfirmada = SITE.cidade !== "PENDENTE";
export const mapaConfirmado = SITE.mapaQuery !== "PENDENTE";

export const INSTAGRAM_URL = `https://www.instagram.com/${SITE.instagram}/`;

export const MAPS_EMBED_URL = mapaConfirmado
  ? `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapaQuery)}&output=embed`
  : null;
export const MAPS_OPEN_URL = mapaConfirmado
  ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapaQuery)}`
  : null;
