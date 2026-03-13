import { type ReactNode } from "react";
import clsx from "clsx";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={clsx(
        "glass rounded-3xl border border-white/15 p-8 shadow-soft backdrop-blur-xl",
        className
      )}
    >
      {children}
    </div>
  );
}
