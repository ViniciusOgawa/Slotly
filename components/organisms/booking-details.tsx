import { Button } from "@/components/atoms/button";
import { StatusBadge } from "@/components/atoms/status-badge";
import { BarbershopMap } from "@/components/molecules/barbershop-map";
import { BookingSummary } from "@/components/molecules/booking-summary";
import { PhoneItem } from "@/components/molecules/phone-item";
import { CancelBookingModal } from "@/components/organisms/cancel-booking-modal";
import { ReviewModal } from "@/components/organisms/review-modal";
import type { BookingItem } from "@/lib/bookings";
import { formatDay, formatPrice } from "@/lib/utils";

export function BookingDetails({
  booking,
  backButton,
  onCancelled,
  onReviewed,
}: {
  booking: BookingItem;
  /** Botão "Voltar", usado quando os detalhes abrem em um painel. */
  backButton?: React.ReactNode;
  onCancelled: () => void;
  onReviewed: () => void;
}) {
  const { id, status, service, barbershop, date, time, myRating } = booking;
  return (
    <div className="flex flex-1 flex-col gap-6 p-5">
      <BarbershopMap barbershop={barbershop} />
      <div className="hidden lg:block">
        <h2 className="text-sm font-bold uppercase">Sobre nós</h2>
        <p className="text-muted mt-3 text-sm">{barbershop.description}</p>
      </div>
      <div className="lg:border-border order-1 grid gap-2.5 lg:order-none lg:border-y lg:py-5">
        {barbershop.phones.map((phone) => (
          <PhoneItem key={phone} phone={phone} />
        ))}
      </div>
      <div className="flex flex-col gap-3">
        <StatusBadge status={status} />
        <BookingSummary
          service={service.name}
          price={formatPrice(service.priceInCents)}
          date={formatDay(date)}
          time={time}
          barbershop={barbershop.name}
        />
      </div>
      <div className="order-2 mt-auto flex gap-3 *:flex-1 empty:hidden">
        {backButton}
        {status === "finished" && (
          <ReviewModal
            bookingId={id}
            barbershopName={barbershop.name}
            currentRating={myRating}
            onReviewed={onReviewed}
            trigger={
              <Button>
                {myRating === null ? "Avaliar" : "Alterar avaliação"}
              </Button>
            }
          />
        )}
        {status === "confirmed" && (
          <CancelBookingModal
            bookingId={id}
            onCancelled={onCancelled}
            trigger={<Button variant="danger">Cancelar Reserva</Button>}
          />
        )}
      </div>
    </div>
  );
}
