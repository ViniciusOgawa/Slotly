"use client";

import { Star } from "lucide-react";
import { useId } from "react";
import { cn } from "@/lib/utils";

export function StarRating({
  value,
  onChange,
}: {
  value: number | null;
  onChange: (value: number) => void;
}) {
  const name = useId();
  return (
    <fieldset className="flex basis-full justify-center">
      <legend className="sr-only">Nota</legend>
      {[1, 2, 3, 4, 5].map((star) => (
        <label
          key={star}
          className="has-focus-visible:outline-primary cursor-pointer rounded-md p-1.5 has-focus-visible:outline-2"
        >
          <input
            type="radio"
            name={name}
            className="sr-only"
            checked={star === value}
            onChange={() => onChange(star)}
          />
          <span className="sr-only">
            {star} {star === 1 ? "estrela" : "estrelas"}
          </span>
          <Star
            className={cn(
              "size-6",
              value !== null && star <= value
                ? "fill-primary text-primary"
                : "text-subtle",
            )}
            aria-hidden
          />
        </label>
      ))}
    </fieldset>
  );
}
