import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { openLeadForm } from "./LeadModal";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  href?: string;
};

/* Links para "#demonstracao" abrem o pop-up do formulário. */
const FORM_HASH = "#demonstracao";

export function ShinyButton({ children, className, href, ...props }: Props) {
  if (href) {
    return (
      <a
        href={href}
        className={cn("shiny-cta", className)}
        onClick={(e) => {
          if (href === FORM_HASH) {
            e.preventDefault();
            openLeadForm();
          }
        }}
      >
        <span>{children}</span>
      </a>
    );
  }
  return (
    <button className={cn("shiny-cta", className)} {...props}>
      <span>{children}</span>
    </button>
  );
}
