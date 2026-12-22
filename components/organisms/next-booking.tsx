import Link from "next/link";
import { SectionTitle } from "@/components/atoms/section-title";
import { BookingCard } from "@/components/molecules/booking-card";
import type { BookingItem } from "@/lib/bookings";

export function NextBooking({ booking }: { booking: BookingItem }) {
  return (
    <section aria-label="Próximo agendamento">
      <SectionTitle compact>Agendamentos</SectionTitle>
      <Link href="/agendamentos" className="block rounded-xl">
        <BookingCard booking={booking} />
      </Link>
    </section>
  );
}
