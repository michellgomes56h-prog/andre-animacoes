import { SITE, SITE_URL } from "@/lib/site";

/** Link geral do WhatsApp (mensagem padrão do site). */
export function linkWhatsApp(mensagem: string = SITE.whatsappMensagem): string {
  return `https://wa.me/${SITE.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
}

/**
 * Link do WhatsApp para pedir orçamento de um brinquedo específico.
 * O wa.me não anexa imagem: a foto entra como link (o WhatsApp costuma mostrar a prévia).
 */
export function linkWhatsAppProduto(nome: string, fotoPath?: string): string {
  const foto = fotoPath ? `\nFoto: ${SITE_URL}${fotoPath}` : "";
  return linkWhatsApp(`Olá André, vim pelo site e quero orçamento do ${nome}${foto}`);
}
