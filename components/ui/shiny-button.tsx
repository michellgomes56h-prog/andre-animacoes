import type React from "react";

interface ShinyButtonProps {
  children: React.ReactNode;
  /** Se informado, renderiza um <a> com o mesmo visual. */
  href?: string;
  onClick?: () => void;
  className?: string;
  /** Abre em nova aba (links externos, ex.: WhatsApp). */
  externo?: boolean;
  "aria-label"?: string;
}

/**
 * Botão principal do site (shiny-button original, brilho dourado).
 * O CSS vive em app/globals.css (classe .shiny-cta) e desliga animações com prefers-reduced-motion.
 */
export function ShinyButton({
  children,
  href,
  onClick,
  className = "",
  externo = false,
  "aria-label": ariaLabel,
}: ShinyButtonProps) {
  if (href) {
    return (
      <a
        href={href}
        className={`shiny-cta ${className}`}
        onClick={onClick}
        aria-label={ariaLabel}
        {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button type="button" className={`shiny-cta ${className}`} onClick={onClick} aria-label={ariaLabel}>
      <span>{children}</span>
    </button>
  );
}
