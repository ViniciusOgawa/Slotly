import Image from "next/image";
import { StatusBadge } from "@/components/atoms/status-badge";
import type { BookingItem } from "@/lib/bookings";
import { cn, formatMonth } from "@/lib/utils";

/** Resumo da reserva. Fica dentro de um link ou botão, por isso só usa span. */
export function BookingCard({
  booking,
  selected,
}: {
  booking: BookingItem;
  /** Destaca o cartão no desktop, onde os detalhes ficam ao lado. */
  selected?: boolean;
}) {
  const { status, service, barbershop, date, time } = booking;
  return (
    <span
      className={cn(
        "border-border bg-card hover:border-subtle flex rounded-xl border text-left transition-colors",
        selected && "lg:border-primary lg:hover:border-primary",
      )}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-2 p-3">
        <StatusBadge status={status} />
        <span className="truncate font-bold">{service.name}</span>
        <span className="flex items-center gap-2 text-sm">
          <Image
            src={barbershop.imageUrl}
            alt=""
            width={24}
            height={24}
            className="size-6 shrink-0 rounded-full object-cover"
          />
          <span className="truncate">{barbershop.name}</span>
        </span>
      </span>
      <span className="border-border flex w-[106px] shrink-0 flex-col items-center justify-center border-l text-xs">
        <span>{formatMonth(date)}</span>
        <span className="text-2xl">{date.slice(8)}</span>
        <span>{time}</span>
      </span>
    </span>
  );
}
