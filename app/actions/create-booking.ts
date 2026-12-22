"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { getAvailableTimes } from "@/lib/availability";
import { Prisma } from "@/lib/generated/prisma/client";
import { getPrisma } from "@/lib/prisma";
import { isValidDate, toInstant } from "@/lib/schedule";

type Result =
  | { ok: true }
  | { ok: false; reason: "login" | "unavailable" | "invalid" };

export async function createBooking(input: {
  serviceId: string;
  date: string;
  time: string;
}): Promise<Result> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, reason: "login" };

  // Os dados vêm do navegador: nada aqui pode ser dado como certo.
  const { serviceId, date, time } = input ?? {};
  if (
    typeof serviceId !== "string" ||
    typeof date !== "string" ||
    typeof time !== "string" ||
    !isValidDate(date)
  ) {
    return { ok: false, reason: "invalid" };
  }

  try {
    const result = await getPrisma().$transaction(async (tx): Promise<Result> => {
      const service = await tx.service.findUnique({
        where: { id: serviceId },
        select: { barbershop: { select: { slug: true } } },
      });
      if (!service) return { ok: false, reason: "invalid" };

      // Reservas da mesma barbearia no mesmo dia entram em fila, para que duas
      // pessoas não peguem o mesmo horário ao mesmo tempo.
      const { slug } = service.barbershop;
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtextextended(${`${slug}:${date}`}, 0))`;

      const times = await getAvailableTimes(slug, date, tx);
      if (!times?.includes(time)) return { ok: false, reason: "unavailable" };

      await tx.booking.create({
        data: { userId: user.id, serviceId, startsAt: toInstant(date, time) },
      });
      return { ok: true };
    });
    if (result.ok) {
      revalidatePath("/agendamentos");
      revalidatePath("/");
    }
    return result;
  } catch (error) {
    // Sessão de um usuário que já não existe no banco.
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2003"
    ) {
      return { ok: false, reason: "login" };
    }
    throw error;
  }
}
