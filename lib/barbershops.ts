import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import type { Prisma } from "@/lib/generated/prisma/client";
import type { ServiceCategory } from "@/lib/generated/prisma/enums";
import { getPrisma } from "@/lib/prisma";

const summarySelect = {
  id: true,
  slug: true,
  name: true,
  address: true,
  imageUrl: true,
} satisfies Prisma.BarbershopSelect;

type SummaryRow = Prisma.BarbershopGetPayload<{ select: typeof summarySelect }>;

export type BarbershopSummary = SummaryRow & {
  /** Média das avaliações, ou null quando ainda não há nenhuma. */
  rating: number | null;
};

async function withRating(rows: SummaryRow[]): Promise<BarbershopSummary[]> {
  if (rows.length === 0) return [];
  const averages = await getPrisma().review.groupBy({
    by: ["barbershopId"],
    where: { barbershopId: { in: rows.map((row) => row.id) } },
    _avg: { rating: true },
  });
  const byId = new Map(averages.map((a) => [a.barbershopId, a._avg.rating]));
  return rows.map((row) => ({ ...row, rating: byId.get(row.id) ?? null }));
}

export async function getRecommended() {
  await connection();
  return withRating(
    await getPrisma().barbershop.findMany({
      where: { isRecommended: true },
      orderBy: { name: "desc" },
      take: 3,
      select: summarySelect,
    }),
  );
}

/** As que têm mais avaliações. */
export async function getPopular() {
  await connection();
  return withRating(
    await getPrisma().barbershop.findMany({
      orderBy: [{ reviews: { _count: "desc" } }, { name: "asc" }],
      take: 8,
      select: summarySelect,
    }),
  );
}

export async function getMostVisited() {
  await connection();
  return withRating(
    await getPrisma().barbershop.findMany({
      orderBy: [{ visits: "desc" }, { name: "asc" }],
      take: 8,
      select: summarySelect,
    }),
  );
}

export async function searchBarbershops(filters: {
  query?: string;
  category?: ServiceCategory;
}) {
  await connection();
  return withRating(
    await getPrisma().barbershop.findMany({
      where: {
        name: filters.query
          ? { contains: filters.query, mode: "insensitive" }
          : undefined,
        services: filters.category
          ? { some: { category: filters.category } }
          : undefined,
      },
      orderBy: { name: "asc" },
      take: 50,
      select: summarySelect,
    }),
  );
}

export type BarbershopDetails = NonNullable<
  Awaited<ReturnType<typeof getBarbershop>>
>;

export const getBarbershop = cache(async (slug: string) => {
  await connection();
  const prisma = getPrisma();
  const barbershop = await prisma.barbershop.findUnique({
    where: { slug },
    select: {
      ...summarySelect,
      description: true,
      phones: true,
      openingHours: {
        select: { weekday: true, opensAt: true, closesAt: true },
      },
      services: {
        orderBy: { category: "asc" },
        select: {
          id: true,
          name: true,
          description: true,
          category: true,
          priceInCents: true,
        },
      },
    },
  });
  if (!barbershop) return null;

  const reviews = await prisma.review.aggregate({
    where: { barbershopId: barbershop.id },
    _avg: { rating: true },
    _count: true,
  });
  return {
    ...barbershop,
    rating: reviews._avg.rating,
    reviewCount: reviews._count,
  };
});
