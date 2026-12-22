import "server-only";
import type { Prisma } from "@/lib/generated/prisma/client";
import { getPrisma } from "@/lib/prisma";
import {
  addDays,
  availableTimes,
  dateInSaoPaulo,
  isBookableDate,
  toInstant,
  weekdayOf,
} from "@/lib/schedule";

/** Horários livres, ou null se a data ou a barbearia não for válida. */
export async function getAvailableTimes(
  slug: string,
  date: string,
  db: Prisma.TransactionClient = getPrisma(),
) {
  const now = new Date();
  if (!isBookableDate(date, dateInSaoPaulo(now))) return null;

  const barbershop = await db.barbershop.findUnique({
    where: { slug },
    select: { openingHours: { where: { weekday: weekdayOf(date) } } },
  });
  if (!barbershop) return null;

  const bookings = await db.booking.findMany({
    where: {
      cancelledAt: null,
      service: { barbershop: { slug } },
      startsAt: {
        gte: toInstant(date, "00:00"),
        lt: toInstant(addDays(date, 1), "00:00"),
      },
    },
    select: { startsAt: true },
  });

  return availableTimes({
    date,
    hours: barbershop.openingHours[0] ?? null,
    booked: bookings.map((booking) => booking.startsAt),
    now,
  });
}
