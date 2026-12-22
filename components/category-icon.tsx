import { Scissors } from "lucide-react";
import type { CategorySlug } from "@/lib/categories";

const paths: Record<Exclude<CategorySlug, "cabelo">, string> = {
  barba:
    "M12 10c-1-1.6-2.600-2.500-4.300-2.500C4.900 7.500 4.300 11 1 11c1 3 3.600 5 6.600 5 2 0 3.600-.9 4.400-2.300.8 1.400 2.400 2.300 4.400 2.300 3 0 5.600-2 6.600-5-3.300 0-3.900-3.500-6.700-3.500-1.700 0-3.300.9-4.300 2.500Z",
  acabamento:
    "M3 5h18v3h2v8h-2v3H3v-3H1V8h2V5Zm3 6v2h2.300a2 2 0 0 0 3.400 0h.6a2 2 0 0 0 3.400 0H18v-2h-2.300a2 2 0 0 0-3.400 0h-.6a2 2 0 0 0-3.400 0H6Z",
  sobrancelha:
    "M1 15.500C3.500 10 8 7.500 13 7.500c4.500 0 8 2.500 10 6-3.500-1.600-6.500-2-10-1.600-4.500.5-8 1.600-12 3.600Z",
  massagem:
    "M6 2h12a2 2 0 0 1 2 2v13H7a1.500 1.500 0 0 0 0 3h13v2H7a4 4 0 0 1-4-4V5a3 3 0 0 1 3-3Z",
  hidratacao:
    "M9 2h7v2h-3v3h2v2.200A6 6 0 0 1 18 15v5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-5a6 6 0 0 1 3-5.800V7h2V4H9V2Zm3 9.500S9.500 14.300 9.500 16a2.500 2.500 0 0 0 5 0c0-1.700-2.500-4.500-2.500-4.500Z",
};

export function CategoryIcon({ category }: { category: CategorySlug }) {
  if (category === "cabelo") return <Scissors className="size-4" aria-hidden />;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      fillRule="evenodd"
      className="size-4"
      aria-hidden
    >
      <path d={paths[category]} />
    </svg>
  );
}
