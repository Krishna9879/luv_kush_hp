import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "gold" | "outline" | "danger" | "muted";
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "primary",
  className,
  icon
}) => {
  const variants = {
    primary: "bg-hospital-900/10 text-hospital-900 border border-hospital-900/20",
    gold: "bg-gold-500/15 text-gold-700 border border-gold-500/30",
    outline: "bg-transparent text-hospital-900 border border-hospital-900/30",
    danger: "bg-red-50 text-red-700 border border-red-200",
    muted: "bg-ivory-300/60 text-charcoal-800 border border-ivory-400/40",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors",
        variants[variant],
        className
      )}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
