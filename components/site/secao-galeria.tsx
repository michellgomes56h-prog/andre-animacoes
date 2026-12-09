import { produtosVitrine } from "@/lib/produtos";
import { Galeria } from "@/components/site/galeria";
import { Reveal } from "@/components/site/reveal";

/**
 * Fora da galeria (as fotos continuam nos cards):
 * - fotos com medidas escritas na imagem (a confirmar) e fotos de print (qualidade baixa);
 * - brinquedos em formato de personagem licenciado (direito de imagem a confirmar).
 */
const FORA_DA_GALERIA = new Set([
  "toboga-12-anos",
  "cama-elastica-2-20",
  "acerte-o-alvo",
  "toboga-centopeia",
  "pula-pula-tematico-escorrega",
  "pula-pula-tematico-perna-longa",
]);

export function SecaoGaleria() {
  const fotos = produtosVitrine.filter(
    (p): p is typeof p & { fotoReal: string } => Boolean(p.fotoReal) && !FORA_DA_GALERIA.has(p.id),
  );
  return (
    <section id="galeria" aria-labelledby="titulo-galeria" className="tema-claro bg-creme-2 text-tinta">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
        <Reveal>
          <h2 id="titulo-galeria" className="font-display text-[1.625rem] leading-tight md:text-4xl">
            Galeria de festas
          </h2>
          <p className="mt-1.5 text-base text-tinta-suave">Fotos reais dos brinquedos. Toque para ampliar.</p>
        </Reveal>
        <div className="mt-4">
          <Galeria fotos={fotos} />
        </div>
      </div>
    </section>
  );
}
