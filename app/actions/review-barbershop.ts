"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";

type Result = { ok: true } | { ok: false; reason: "login" | "invalid" };

/** Cria ou altera a avaliação do cliente. Só vale para quem já foi atendido. */
export async function reviewBarbershop(input: {
  bookingId: string;
  rating: number;
}): Promise<Result> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, reason: "login" };

  const { bookingId, rating } = input ?? {};
  if (
    typeof bookingId !== "string" ||
    !Number.isInteger(rating) ||
    rating < 1 ||
    rating > 5
  ) {
    return { ok: false, reason: "invalid" };
  }

  const booking = await getPrisma().booking.findFirst({
    where: {
      id: bookingId,
      userId: user.id,
      cancelledAt: null,
      startsAt: { lte: new Date() },
    },
    select: { service: { select: { barbershopId: true } } },
  });
  if (!booking) return { ok: false, reason: "invalid" };

  const key = { userId: user.id, barbershopId: booking.service.barbershopId };
  await getPrisma().review.upsert({
    where: { userId_barbershopId: key },
    create: { ...key, rating },
    update: { rating },
  });

  // A nota aparece em várias páginas.
  revalidatePath("/", "layout");
  return { ok: true };
}
