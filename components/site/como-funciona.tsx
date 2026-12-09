import { Reveal } from "@/components/site/reveal";

const PASSOS = [
  { titulo: "Escolha", texto: "Veja os brinquedos e a recreação e escolha o que combina com a sua festa." },
  { titulo: "Chame no WhatsApp e agende", texto: "Mande mensagem a qualquer hora, peça o orçamento e combine a data." },
  { titulo: "A gente monta e cuida de tudo", texto: "A equipe monta o brinquedo e cuida de tudo para você só curtir a festa." },
];

export function ComoFunciona() {
  return (
    <section id="como-funciona" aria-labelledby="titulo-como-funciona" className="tema-claro bg-creme-2 text-tinta">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
        <Reveal>
          <h2 id="titulo-como-funciona" className="font-display text-[1.625rem] leading-tight md:text-4xl">
            Como funciona
          </h2>
        </Reveal>

        <ol className="mt-5 grid gap-3 md:grid-cols-3 md:gap-6">
          {PASSOS.map((p, i) => (
            <li key={p.titulo}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="ingresso flex h-full items-start gap-3 p-3 md:flex-col md:gap-4 md:p-5">
                  <span
                    aria-hidden="true"
                    className="font-display inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-circo text-xl text-creme"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold leading-tight">
                      <span className="sr-only">Passo {i + 1}: </span>
                      {p.titulo}
                    </h3>
                    <p className="mt-1 text-base leading-snug text-tinta-suave">{p.texto}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
