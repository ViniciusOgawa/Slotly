import type { Metadata } from "next";
import { Suspense } from "react";
import { BarbershopCard } from "@/components/barbershop-card";
import { SearchForm } from "@/components/search-form";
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
      {barbershops.length === 0 ? (
        <p className="text-muted text-sm">
          Nenhuma barbearia encontrada. Tente outro nome.
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {barbershops.map((barbershop) => (
            <li key={barbershop.id}>
              <BarbershopCard barbershop={barbershop} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function BarbershopsPage({
  searchParams,
}: PageProps<"/barbearias">) {
  return (
    <div className="container-page py-6 lg:py-10">
      <div className="mb-6 max-w-xl">
        <SearchForm />
      </div>
      <Suspense
        fallback={<p className="text-muted text-sm">Buscando barbearias…</p>}
      >
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
