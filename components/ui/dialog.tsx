"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Dialog (padrão shadcn, sobre Radix). O Radix já cuida de:
 * foco preso dentro do painel, fechar com Esc, fechar ao clicar fora e aria-modal.
 */
const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogClose = DialogPrimitive.Close;
const DialogTitle = DialogPrimitive.Title;
const DialogDescription = DialogPrimitive.Description;

const DialogOverlay = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-[60] bg-noite/80 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 motion-reduce:animate-none",
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = "DialogOverlay";

interface DialogContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  /** "painel": bottom sheet no celular e janela centralizada no desktop. "tela": imagem ampliada. */
  modo?: "painel" | "tela";
  /** Cor do botão de fechar. */
  fecharClassName?: string;
}

const DialogContent = React.forwardRef<React.ComponentRef<typeof DialogPrimitive.Content>, DialogContentProps>(
  ({ className, children, modo = "painel", fecharClassName, ...props }, ref) => (
    <DialogPrimitive.Portal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          "tema-claro fixed z-[70] focus:outline-none motion-reduce:animate-none",
          modo === "painel" &&
            "inset-x-0 bottom-0 max-h-[92svh] overflow-y-auto overscroll-contain rounded-t-2xl border-t-2 border-noite bg-creme text-tinta data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom data-[state=closed]:animate-out data-[state=closed]:slide-out-to-bottom md:inset-auto md:left-1/2 md:top-1/2 md:max-h-[90svh] md:w-[min(44rem,calc(100vw-3rem))] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-2xl md:border-2 md:data-[state=open]:zoom-in-95 md:data-[state=open]:slide-in-from-bottom-0 md:data-[state=closed]:slide-out-to-bottom-0 md:data-[state=closed]:zoom-out-95",
          modo === "tela" &&
            "inset-0 flex flex-col items-center justify-center bg-transparent p-3 text-creme data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 md:p-8",
          className,
        )}
        {...props}
      >
        {children}
        <DialogPrimitive.Close
          aria-label="Fechar"
          className={cn(
            "absolute right-3 top-3 z-10 inline-flex size-11 items-center justify-center rounded-full border-2 border-creme bg-noite text-creme transition-colors hover:bg-circo",
            modo === "tela" && "right-3 top-3 md:right-6 md:top-6",
            fecharClassName,
          )}
        >
          <X className="size-6" aria-hidden="true" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  ),
);
DialogContent.displayName = "DialogContent";

export { Dialog, DialogTrigger, DialogClose, DialogContent, DialogTitle, DialogDescription };
