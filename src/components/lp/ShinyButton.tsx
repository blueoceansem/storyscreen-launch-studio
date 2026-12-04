import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  href?: string;
};

export function ShinyButton({ children, className, href, ...props }: Props) {
  if (href) {
    return (
      <a href={href} className={cn("shiny-cta", className)}>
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
