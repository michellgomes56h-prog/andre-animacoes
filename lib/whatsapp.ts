import { SITE } from "@/lib/site";

/** Link geral do WhatsApp (mensagem padrão do site). */
export function linkWhatsApp(mensagem: string = SITE.whatsappMensagem): string {
  return `https://wa.me/${SITE.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
}

/** Link do WhatsApp para pedir orçamento de um brinquedo específico. */
export function linkWhatsAppProduto(nome: string): string {
  return linkWhatsApp(`Olá André, vim pelo site e quero orçamento do ${nome}`);
}
