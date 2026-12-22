import "server-only";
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
export async function getAvailableTimes(slug: string, date: string) {
  const now = new Date();
  if (!isBookableDate(date, dateInSaoPaulo(now))) return null;

  const prisma = getPrisma();
  const [barbershop, bookings] = await Promise.all([
    prisma.barbershop.findUnique({
      where: { slug },
      select: { openingHours: { where: { weekday: weekdayOf(date) } } },
    }),
    prisma.booking.findMany({
      where: {
        cancelledAt: null,
        service: { barbershop: { slug } },
        startsAt: {
          gte: toInstant(date, "00:00"),
          lt: toInstant(addDays(date, 1), "00:00"),
        },
      },
      select: { startsAt: true },
    }),
  ]);
  if (!barbershop) return null;

  return availableTimes({
    date,
    hours: barbershop.openingHours[0] ?? null,
    booked: bookings.map((booking) => booking.startsAt),
    now,
  });
}
