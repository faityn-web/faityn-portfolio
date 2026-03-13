import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import { type ButtonHTMLAttributes, type ReactNode } from "react";

const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ring-offset-transparent",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-500 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)] hover:bg-brand-400 active:bg-brand-600",
        secondary:
          "bg-white/10 text-white hover:bg-white/15 active:bg-white/20",
        ghost:
          "bg-transparent text-white hover:bg-white/10 active:bg-white/15",
      },
      size: {
        sm: "px-4 py-2 text-xs",
        md: "px-5 py-3 text-sm",
        lg: "px-6 py-4 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonStyles> {
  href?: string;
  children: ReactNode;
}

export function Button({ href, className, children, ...props }: ButtonProps) {
  const classNames = buttonStyles({ className, ...props });

  if (href) {
    return (
      <Link href={href} className={classNames} aria-label={typeof children === "string" ? children : undefined}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classNames} type="button" {...props}>
      {children}
    </button>
  );
}
