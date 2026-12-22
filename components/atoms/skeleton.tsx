import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={cn("bg-card animate-pulse rounded-2xl", className)} />
  );
}
