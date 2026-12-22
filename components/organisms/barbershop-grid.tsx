import { BarbershopCard } from "@/components/molecules/barbershop-card";
import type { BarbershopSummary } from "@/lib/barbershops";

export function BarbershopGrid({
  barbershops,
}: {
  barbershops: BarbershopSummary[];
}) {
  if (barbershops.length === 0) {
    return (
      <p className="text-muted text-sm">
        Nenhuma barbearia encontrada. Tente outro nome.
      </p>
    );
  }
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
      {barbershops.map((barbershop) => (
        <li key={barbershop.id}>
          <BarbershopCard barbershop={barbershop} />
        </li>
      ))}
    </ul>
  );
}
