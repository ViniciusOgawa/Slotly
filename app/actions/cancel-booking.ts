"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";

type Result = { ok: true } | { ok: false; reason: "login" | "invalid" };

export async function cancelBooking(bookingId: string): Promise<Result> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, reason: "login" };
  if (typeof bookingId !== "string") return { ok: false, reason: "invalid" };

  // Só cancela reservas do próprio usuário que ainda não começaram.
  const now = new Date();
  const { count } = await getPrisma().booking.updateMany({
    where: {
      id: bookingId,
      userId: user.id,
      cancelledAt: null,
      startsAt: { gt: now },
    },
    data: { cancelledAt: now },
  });
  if (count === 0) return { ok: false, reason: "invalid" };

  revalidatePath("/agendamentos");
  revalidatePath("/");
  return { ok: true };
}
