"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Button } from "@/components/atoms/button";
import { SectionTitle } from "@/components/atoms/section-title";
import { BookingCard } from "@/components/molecules/booking-card";
import { Sheet, SheetClose } from "@/components/molecules/sheet";
import { SuccessModal } from "@/components/molecules/success-modal";
import { BookingDetails } from "@/components/organisms/booking-details";
import type { BookingItem } from "@/lib/bookings";

/** Lista de reservas. Os detalhes ficam ao lado no desktop e em um painel no celular. */
export function BookingList({
  confirmed,
  finished,
}: {
  confirmed: BookingItem[];
  finished: BookingItem[];
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isReviewed, setIsReviewed] = useState(false);
  const lastCard = useRef<HTMLButtonElement>(null);

  const bookings = [...confirmed, ...finished];
  const selected =
    bookings.find((booking) => booking.id === selectedId) ?? bookings[0];

  if (!selected) {
    return (
      <div className="flex flex-col items-start gap-4">
        <p className="text-muted text-sm">Você ainda não tem agendamentos.</p>
        <Button asChild>
          <Link href="/barbearias">Ver barbearias</Link>
        </Button>
      </div>
    );
  }

  const groups = [
    { title: "Confirmados", items: confirmed },
    { title: "Finalizados", items: finished },
  ].filter((group) => group.items.length > 0);

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,480px)_minmax(0,480px)]">
      <div className="flex min-w-0 flex-col gap-6">
        {groups.map(({ title, items }) => (
          <section key={title} aria-label={title}>
            <SectionTitle compact>{title}</SectionTitle>
            <ul className="grid gap-3">
              {items.map((booking) => (
                <li key={booking.id}>
                  <button
                    type="button"
                    className="block w-full cursor-pointer rounded-xl"
                    aria-current={booking.id === selected.id || undefined}
                    onClick={(event) => {
                      lastCard.current = event.currentTarget;
                      setSelectedId(booking.id);
                      setIsSheetOpen(
                        !window.matchMedia("(min-width: 1024px)").matches,
                      );
                    }}
                  >
                    <BookingCard
                      booking={booking}
                      selected={booking.id === selected.id}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <aside
        aria-label="Informações da reserva"
        className="bg-card hidden rounded-2xl lg:block"
      >
        <BookingDetails
          key={selected.id}
          booking={selected}
          onCancelled={() => setSelectedId(null)}
          onReviewed={() => setIsReviewed(true)}
        />
      </aside>
      <Sheet
        title="Informações da Reserva"
        className="lg:hidden"
        open={isSheetOpen}
        onOpenChange={setIsSheetOpen}
        returnFocusTo={lastCard}
      >
        <BookingDetails
          key={selected.id}
          booking={selected}
          onCancelled={() => setIsSheetOpen(false)}
          onReviewed={() => {
            setIsSheetOpen(false);
            setIsReviewed(true);
          }}
          backButton={
            <SheetClose asChild>
              <Button variant="secondary">Voltar</Button>
            </SheetClose>
          }
        />
      </Sheet>
      <SuccessModal
        title="Avaliação Efetuada"
        description="Sua avaliação foi efetuada com sucesso."
        open={isReviewed}
        onOpenChange={setIsReviewed}
      />
    </div>
  );
}
