import { SectionTitle } from "@/components/atoms/section-title";
import { Skeleton } from "@/components/atoms/skeleton";
import { BarbershopCard } from "@/components/molecules/barbershop-card";
import { Carousel } from "@/components/molecules/carousel";
import type { BarbershopSummary } from "@/lib/barbershops";
import { cn } from "@/lib/utils";

const itemClass = "w-[167px] shrink-0 snap-start sm:w-[200px] lg:w-[220px]";

type SectionProps = {
  title: string;
  /** Versão com título pequeno, usada no topo da página. */
  compact?: boolean;
};

export function BarbershopSection({
  title,
  compact,
  barbershops,
}: SectionProps & { barbershops: BarbershopSummary[] }) {
  if (barbershops.length === 0) return null;
  return (
    <section aria-label={title} className="min-w-0">
      <SectionTitle compact={compact}>{title}</SectionTitle>
      <Carousel label={title}>
        {barbershops.map((barbershop) => (
          <li key={barbershop.id} className={itemClass}>
            <BarbershopCard barbershop={barbershop} eager={compact} />
          </li>
        ))}
      </Carousel>
    </section>
  );
}

export function BarbershopSectionSkeleton({ title, compact }: SectionProps) {
  return (
    <div className="min-w-0" aria-busy>
      <SectionTitle compact={compact}>{title}</SectionTitle>
      <div className="flex gap-4 overflow-hidden lg:gap-5">
        {Array.from({ length: compact ? 3 : 5 }, (_, i) => (
          <Skeleton key={i} className={cn(itemClass, "h-[290px]")} />
        ))}
      </div>
    </div>
  );
}
