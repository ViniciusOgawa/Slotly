import "server-only";
import { connection } from "next/server";
import type { Prisma } from "@/lib/generated/prisma/client";
import { getPrisma } from "@/lib/prisma";
import { dateInSaoPaulo, timeInSaoPaulo } from "@/lib/schedule";

const bookingSelect = {
  id: true,
  startsAt: true,
  service: {
    select: {
      name: true,
      priceInCents: true,
      barbershop: {
        select: {
          name: true,
          address: true,
          description: true,
          phones: true,
          imageUrl: true,
        },
      },
    },
  },
} satisfies Prisma.BookingSelect;

type BookingRow = Prisma.BookingGetPayload<{ select: typeof bookingSelect }>;

export type BookingItem = ReturnType<typeof toItem>;

function toItem(row: BookingRow, status: "confirmed" | "finished") {
  const { barbershop, ...service } = row.service;
  return {
    id: row.id,
    status,
    date: dateInSaoPaulo(row.startsAt),
    time: timeInSaoPaulo(row.startsAt),
    service,
    barbershop,
  };
}

/** Reservas que ainda vão acontecer, da mais próxima para a mais distante. */
export async function getConfirmedBookings(userId: string, limit?: number) {
  await connection();
  const rows = await getPrisma().booking.findMany({
    where: { userId, cancelledAt: null, startsAt: { gt: new Date() } },
    orderBy: { startsAt: "asc" },
    take: limit,
    select: bookingSelect,
  });
  return rows.map((row) => toItem(row, "confirmed"));
}

/** As últimas reservas que já passaram, da mais recente para a mais antiga. */
export async function getFinishedBookings(userId: string) {
  await connection();
  const rows = await getPrisma().booking.findMany({
    where: { userId, cancelledAt: null, startsAt: { lte: new Date() } },
    orderBy: { startsAt: "desc" },
    take: 50,
    select: bookingSelect,
  });
  return rows.map((row) => toItem(row, "finished"));
}
