import type { Metadata } from "next";
import { Suspense } from "react";
import { BarbershopGrid } from "@/components/organisms/barbershop-grid";
import { SearchTemplate } from "@/components/templates/search-template";
import { searchBarbershops } from "@/lib/barbershops";
import { categories } from "@/lib/categories";

export const metadata: Metadata = { title: "Barbearias" };

type SearchParams = PageProps<"/barbearias">["searchParams"];

const first = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value)?.trim() || undefined;

async function Results({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const query = first(params.busca);
  const slug = first(params.categoria);
  const category = categories.find((item) => item.slug === slug);
  const barbershops = await searchBarbershops({
    query,
    category: category?.value,
  });
  const term = [query, category?.label].filter(Boolean).join(" · ");

  return (
    <>
      <h1 className="mb-4 text-xl font-bold">
        {term ? `Resultados para “${term}”` : "Todas as barbearias"}
      </h1>
      <BarbershopGrid barbershops={barbershops} />
    </>
  );
}

export default function BarbershopsPage({
  searchParams,
}: PageProps<"/barbearias">) {
  return (
    <SearchTemplate>
      <Suspense
        fallback={<p className="text-muted text-sm">Buscando barbearias…</p>}
      >
        <Results searchParams={searchParams} />
      </Suspense>
    </SearchTemplate>
  );
}
