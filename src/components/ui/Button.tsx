import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF] disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[#00D9FF] text-[#050608] hover:bg-[#33E1FF] border border-[#00D9FF]",
  secondary:
    "bg-[#0D1015] text-[#F5F5F5] border border-[#C0C7D1]/25 hover:border-[#00D9FF]/60 hover:text-[#00D9FF]",
  ghost:
    "bg-transparent text-[#C0C7D1] border border-transparent hover:border-[#C0C7D1]/20 hover:text-[#F5F5F5]",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}

export function Button({
  variant = "secondary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  children: ReactNode;
}

export function LinkButton({
  variant = "secondary",
  className = "",
  children,
  ...props
}: LinkButtonProps) {
  return (
    <a
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
