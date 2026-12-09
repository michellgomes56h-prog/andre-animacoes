import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** Botão base (padrão shadcn): alvo de toque ≥ 44px e foco visível. */
const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 px-5 text-base font-extrabold transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /** Principal: vermelho-circo com texto creme (≈5,6:1). */
        circo: "border-circo bg-circo text-creme hover:border-circo-escuro hover:bg-circo-escuro",
        /** Secundário sobre creme: contorno azul-noite. */
        contorno: "border-noite bg-transparent text-noite hover:bg-noite hover:text-creme",
        /** Secundário sobre azul-noite: contorno creme. */
        contornoEscuro: "border-creme bg-transparent text-creme hover:bg-creme hover:text-noite",
      },
      size: {
        padrao: "h-11",
        grande: "h-12",
      },
    },
    defaultVariants: { variant: "circo", size: "padrao" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
