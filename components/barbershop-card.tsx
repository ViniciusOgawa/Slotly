import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { BarbershopSummary } from "@/lib/barbershops";

export function BarbershopCard({
  barbershop,
  eager,
}: {
  barbershop: BarbershopSummary;
  /** Para cards visíveis assim que a página abre. */
  eager?: boolean;
}) {
  const { name, address, imageUrl, rating, slug } = barbershop;
  return (
    <article className="border-border bg-card flex h-full flex-col rounded-2xl border p-1">
      <div className="relative aspect-square overflow-hidden rounded-xl lg:aspect-[211/160]">
        <Image
          src={imageUrl}
          alt=""
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 220px, 50vw"
          className="object-cover"
        />
        {rating !== null && (
          <p className="bg-primary-dark/90 absolute top-2 left-2 flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold">
            <Star className="fill-primary text-primary size-3" aria-hidden />
            <span className="sr-only">Nota </span>
            {rating.toFixed(1).replace(".", ",")}
          </p>
        )}
      </div>
      <div className="flex flex-1 flex-col px-2 pt-2 pb-2">
        <h3 className="truncate font-bold">{name}</h3>
        <p className="text-muted mb-3 line-clamp-2 min-h-8 text-xs">{address}</p>
        <Button variant="secondary" className="mt-auto w-full" asChild>
          <Link
            href={`/barbearias/${slug}`}
            aria-label={`Reservar em ${name}`}
          >
            Reservar
          </Link>
        </Button>
      </div>
    </article>
  );
}
