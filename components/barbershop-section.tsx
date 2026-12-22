import { BarbershopCard } from "@/components/barbershop-card";
import { Carousel } from "@/components/carousel";
import type { BarbershopSummary } from "@/lib/barbershops";
import { cn } from "@/lib/utils";

const itemClass = "w-[167px] shrink-0 snap-start sm:w-[200px] lg:w-[220px]";

function SectionTitle({ title, compact }: { title: string; compact?: boolean }) {
  return (
    <h2
      className={cn(
        "text-muted mb-3 text-xs font-bold uppercase",
        !compact &&
          "lg:text-foreground lg:mb-5 lg:text-xl lg:normal-case",
      )}
    >
      {title}
    </h2>
  );
}

type SectionProps = {
  title: string;
  /** Mantém o título pequeno também no desktop. */
  compact?: boolean;
};

export async function BarbershopSection({
  title,
  compact,
  load,
}: SectionProps & { load: () => Promise<BarbershopSummary[]> }) {
  const barbershops = await load();
  if (barbershops.length === 0) return null;
  return (
    <section aria-label={title} className="min-w-0">
      <SectionTitle title={title} compact={compact} />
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
      <SectionTitle title={title} compact={compact} />
      <div className="flex gap-4 overflow-hidden lg:gap-5">
        {Array.from({ length: compact ? 3 : 5 }, (_, i) => (
          <div
            key={i}
            className={cn(
              itemClass,
              "bg-card h-[290px] animate-pulse rounded-2xl",
            )}
          />
        ))}
      </div>
    </div>
  );
}
