import type { ServiceCategory } from "@/lib/generated/prisma/enums";

export const categories = [
  { slug: "cabelo", label: "Cabelo", value: "CABELO" },
  { slug: "barba", label: "Barba", value: "BARBA" },
  { slug: "acabamento", label: "Acabamento", value: "ACABAMENTO" },
  { slug: "sobrancelha", label: "Sobrancelha", value: "SOBRANCELHA" },
  { slug: "massagem", label: "Massagem", value: "MASSAGEM" },
  { slug: "hidratacao", label: "Hidratação", value: "HIDRATACAO" },
] as const satisfies readonly {
  slug: string;
  label: string;
  value: ServiceCategory;
}[];

export type CategorySlug = (typeof categories)[number]["slug"];

export function categoryHref(slug: CategorySlug) {
  return `/barbearias?categoria=${slug}`;
}
