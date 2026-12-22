import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function RatingBadge({
  rating,
  className,
}: {
  rating: number;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "bg-primary-dark/90 flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold",
        className,
      )}
    >
      <Star className="fill-primary text-primary size-3" aria-hidden />
      <span className="sr-only">Nota </span>
      {rating.toFixed(1).replace(".", ",")}
    </p>
  );
}
