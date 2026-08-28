import React from "react";
import { Badge } from "./Badge";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge?: string;
  badgeVariant?: "primary" | "gold" | "outline" | "danger" | "muted";
  title: string;
  subtitle?: string;
  centered?: boolean;
  dark?: boolean;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  badgeVariant = "gold",
  title,
  subtitle,
  centered = false,
  dark = false,
  className,
}) => {
  return (
    <div
      className={cn(
        "max-w-3xl mb-12 lg:mb-16",
        centered ? "mx-auto text-center" : "",
        className
      )}
    >
      {badge && (
        <div className={cn("mb-4", centered ? "flex justify-center" : "")}>
          <Badge variant={badgeVariant}>{badge}</Badge>
        </div>
      )}
      <h2
        className={cn(
          "font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight",
          dark ? "text-ivory-100" : "text-hospital-900"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg leading-relaxed",
            dark ? "text-ivory-300/80" : "text-muted-foreground"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
