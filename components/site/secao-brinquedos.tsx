import { categoriasVitrine, produtosVitrine } from "@/lib/produtos";
import { Brinquedos } from "@/components/site/brinquedos";
import { Toldo } from "@/components/site/toldo";

export function SecaoBrinquedos() {
  return (
    <section id="brinquedos" aria-labelledby="titulo-brinquedos" className="tema-claro bg-creme text-tinta">
      <Toldo />
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-6 md:pb-16 md:pt-10">
        <h2 id="titulo-brinquedos" className="font-display text-[1.625rem] leading-tight md:text-4xl">
          Brinquedos e recreação
        </h2>
        <p className="mt-1.5 text-base text-tinta-suave">Toque num item para ver os detalhes.</p>
        <div className="mt-4">
          <Brinquedos categorias={categoriasVitrine} produtos={produtosVitrine} />
        </div>
      </div>
    </section>
  );
}
