import Image from "next/image";
import { Suspense } from "react";
import { connection } from "next/server";
import {
  BarbershopSection,
  BarbershopSectionSkeleton,
} from "@/components/barbershop-section";
import { CategoryChips } from "@/components/category-chips";
import { PromoBanner } from "@/components/promo-banner";
import { SearchForm } from "@/components/search-form";
import { getMostVisited, getPopular, getRecommended } from "@/lib/barbershops";
import { formatToday } from "@/lib/utils";

async function Today() {
  await connection();
  return formatToday(new Date());
}

export default function HomePage() {
  return (
    <div className="pb-10 lg:pb-24">
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10 hidden overflow-hidden lg:block">
          <Image
            src="/images/classica-cortez.webp"
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover opacity-15 grayscale"
          />
          <div className="from-background/20 to-background absolute inset-0 bg-linear-to-b" />
        </div>

        <div className="container-page grid gap-6 pt-6 lg:grid-cols-[minmax(280px,1fr)_minmax(0,700px)] lg:gap-x-32 lg:py-16">
          <div className="flex min-w-0 flex-col gap-6 lg:gap-12">
            <div>
              <h1 className="text-xl lg:text-2xl">
                Olá, <strong className="font-bold">Faça seu login!</strong>
              </h1>
              <p className="min-h-5 text-sm">
                <Suspense>
                  <Today />
                </Suspense>
              </p>
            </div>
            <SearchForm />
            <CategoryChips className="lg:hidden" />
            <PromoBanner className="lg:hidden" />
          </div>

          <Suspense
            fallback={<BarbershopSectionSkeleton title="Recomendados" compact />}
          >
            <BarbershopSection
              title="Recomendados"
              load={getRecommended}
              compact
            />
          </Suspense>
        </div>
      </section>

      <div className="container-page flex flex-col gap-10 pt-6 lg:pt-10">
        <Suspense fallback={<BarbershopSectionSkeleton title="Populares" />}>
          <BarbershopSection title="Populares" load={getPopular} />
        </Suspense>
        <div className="hidden lg:block">
          <Suspense
            fallback={<BarbershopSectionSkeleton title="Mais Visitados" />}
          >
            <BarbershopSection title="Mais Visitados" load={getMostVisited} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
