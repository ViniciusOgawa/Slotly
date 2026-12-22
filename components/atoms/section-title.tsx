import { cn } from "@/lib/utils";

export function SectionTitle({
  children,
  compact,
}: {
  children: React.ReactNode;
  /** Mantém o título pequeno também no desktop. */
  compact?: boolean;
}) {
  return (
    <h2
      className={cn(
        "text-muted mb-3 text-xs font-bold uppercase",
        !compact && "lg:text-foreground lg:mb-5 lg:text-xl lg:normal-case",
      )}
    >
      {children}
    </h2>
  );
}
