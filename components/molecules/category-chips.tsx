import Link from "next/link";
import { CategoryIcon } from "@/components/atoms/category-icon";
import { Button } from "@/components/atoms/button";
import { categories, categoryHref } from "@/lib/categories";
import { cn } from "@/lib/utils";

export function CategoryChips({ className }: { className?: string }) {
  return (
    <ul
      aria-label="Categorias"
      className={cn(
        "scrollbar-none -mx-5 flex gap-3 overflow-x-auto px-5",
        className,
      )}
    >
      {categories.map(({ slug, label }) => (
        <li key={slug}>
          <Button variant="outline" className="h-11" asChild>
            <Link href={categoryHref(slug)}>
              <CategoryIcon category={slug} />
              {label}
            </Link>
          </Button>
        </li>
      ))}
    </ul>
  );
}
