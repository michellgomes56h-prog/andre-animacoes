interface Estrela {
  l: string;
  t: string;
  s: number;
  d: string;
  u: string;
  o: number;
}

const HERO: Estrela[] = [
  { l: "8%", t: "14%", s: 12, d: "0s", u: "4.5s", o: 0.9 },
  { l: "88%", t: "10%", s: 16, d: "1.2s", u: "5s", o: 0.9 },
  { l: "30%", t: "26%", s: 9, d: "2.2s", u: "4s", o: 0.7 },
  { l: "94%", t: "34%", s: 10, d: "0.6s", u: "5.5s", o: 0.8 },
  { l: "14%", t: "42%", s: 8, d: "3s", u: "4.2s", o: 0.6 },
];

const SECAO: Estrela[] = [
  { l: "90%", t: "6%", s: 13, d: "0s", u: "4.5s", o: 0.8 },
  { l: "95%", t: "42%", s: 9, d: "1.4s", u: "5s", o: 0.6 },
  { l: "88%", t: "82%", s: 11, d: "2.4s", u: "4s", o: 0.7 },
  { l: "3%", t: "94%", s: 9, d: "0.8s", u: "5.5s", o: 0.6 },
];

/** Estrelinhas douradas como textura sobre o azul-noite. Só cintilam se o usuário não pediu "menos movimento". */
export function Estrelas({ variante = "secao" }: { variante?: "hero" | "secao" }) {
  const lista = variante === "hero" ? HERO : SECAO;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {lista.map((e, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="estrela absolute fill-ouro"
          style={
            {
              left: e.l,
              top: e.t,
              width: e.s,
              height: e.s,
              opacity: e.o,
              "--atraso": e.d,
              "--dur": e.u,
            } as React.CSSProperties
          }
        >
          <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
        </svg>
      ))}
    </div>
  );
}
