import { textoPreco, type Produto } from "@/lib/produtos-tipos";
import { cn } from "@/lib/utils";

/** Etiqueta de preço em formato de ingresso: vermelha, texto creme (≈5,6:1). */
export function EtiquetaPreco({
  produto,
  grande = false,
  className,
}: {
  produto: Pick<Produto, "preco" | "variantes">;
  grande?: boolean;
  className?: string;
}) {
  const { prefixo, valor } = textoPreco(produto);
  return (
    <p className={cn("etiqueta", grande && "px-5 py-1.5", className)}>
      {prefixo && <span className="text-sm font-semibold leading-none opacity-95">{prefixo}</span>}
      <span className={grande ? "text-2xl leading-tight" : "text-lg leading-tight"}>{valor}</span>
    </p>
  );
}
