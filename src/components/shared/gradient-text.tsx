import { cn } from "@/lib/utils";

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "blue";
  as?: React.ElementType;
}

export function GradientText({
  children,
  className,
  variant = "default",
  as: Component = "span",
}: GradientTextProps) {
  return (
    <Component
      className={cn(
        variant === "default" ? "gradient-text" : "gradient-text-blue",
        className
      )}
    >
      {children}
    </Component>
  );
}
