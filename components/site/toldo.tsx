/** Faixa de toldo (listras vermelho e creme, barra em ondas). Decorativa: fica no topo da seção e "pende" sobre ela. */
export function Toldo({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`toldo ${className}`} />;
}
