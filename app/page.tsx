import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Servicos } from "@/components/site/servicos";
import { ShowDeMagica } from "@/components/site/show-de-magica";
import { SecaoBrinquedos } from "@/components/site/secao-brinquedos";
import { ComoFunciona } from "@/components/site/como-funciona";
import { Sobre } from "@/components/site/sobre";
import { SecaoGaleria } from "@/components/site/secao-galeria";
import { Depoimentos } from "@/components/site/depoimentos";
import { OndeAtendemos } from "@/components/site/onde-atendemos";
import { Contato } from "@/components/site/contato";
import Footer02 from "@/components/ui/footer-02";

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="tema-escuro sr-only z-[80] rounded-md border-2 border-noite bg-creme px-4 py-3 font-extrabold text-noite focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <div>
        <main id="conteudo">
          <Hero />
          <Servicos />
          <ShowDeMagica />
          <SecaoBrinquedos />
          <ComoFunciona />
          <Sobre />
          <SecaoGaleria />
          <Depoimentos />
          <OndeAtendemos />
          <Contato />
        </main>
        <Footer02 />
      </div>
    </>
  );
}
