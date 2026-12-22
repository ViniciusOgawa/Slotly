import Image from "next/image";
import { Suspense } from "react";
import { CategoryChips } from "@/components/molecules/category-chips";
import { Greeting } from "@/components/molecules/greeting";
import { PromoBanner } from "@/components/molecules/promo-banner";
import { SearchForm } from "@/components/molecules/search-form";
import { Header } from "@/components/organisms/header";
import { PageTemplate } from "@/components/templates/page-template";

type HomeTemplateProps = {
  today: React.ReactNode;
  nextBooking: React.ReactNode;
  recommended: React.ReactNode;
  popular: React.ReactNode;
  mostVisited: React.ReactNode;
};

export function HomeTemplate({
  today,
  nextBooking,
  recommended,
  popular,
  mostVisited,
}: HomeTemplateProps) {
  return (
    <PageTemplate header={<Header />}>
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
                  <Suspense fallback="Olá!">
                    <Greeting />
                  </Suspense>
                </h1>
                <p className="min-h-5 text-sm">{today}</p>
              </div>
              <SearchForm />
              <CategoryChips className="lg:hidden" />
              <PromoBanner className="lg:hidden" />
              {nextBooking}
            </div>
            {recommended}
          </div>
        </section>

        <div className="container-page flex flex-col gap-10 pt-6 lg:pt-10">
          {popular}
          <div className="hidden lg:block">{mostVisited}</div>
        </div>
      </div>
    </PageTemplate>
  );
}
