import { ServiceCard } from "@/components/molecules/service-card";
import { BookingSheet } from "@/components/organisms/booking-sheet";
import type { BarbershopDetails } from "@/lib/barbershops";
import { categories } from "@/lib/categories";

function serviceImage(category: string) {
  const slug = categories.find((item) => item.value === category)?.slug;
  return `/images/servicos/${slug ?? "cabelo"}.webp`;
}

export function ServiceList({
  barbershop,
  today,
}: {
  barbershop: BarbershopDetails;
  today: string;
}) {
  const { slug, name, services, openingHours } = barbershop;
  return (
    <ul className="grid gap-3 md:grid-cols-2 lg:gap-x-5">
      {services.map((service) => (
        <li key={service.id}>
          <ServiceCard
            name={service.name}
            description={service.description}
            priceInCents={service.priceInCents}
            imageUrl={serviceImage(service.category)}
            action={
              <BookingSheet
                barbershop={{ slug, name }}
                service={{
                  id: service.id,
                  name: service.name,
                  priceInCents: service.priceInCents,
                }}
                today={today}
                openWeekdays={openingHours.map((hours) => hours.weekday)}
              />
            }
          />
        </li>
      ))}
    </ul>
  );
}
