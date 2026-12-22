import { ChevronLeft, MapPin, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/atoms/button";
import { SectionTitle } from "@/components/atoms/section-title";
import { Skeleton } from "@/components/atoms/skeleton";
import { PhoneItem } from "@/components/molecules/phone-item";
import { BarbershopInfo } from "@/components/organisms/barbershop-info";
import { Header } from "@/components/organisms/header";
import { MobileMenu } from "@/components/organisms/mobile-menu";
import { ServiceList } from "@/components/organisms/service-list";
import { PageTemplate } from "@/components/templates/page-template";
import type { BarbershopDetails } from "@/lib/barbershops";
import { formatRating } from "@/lib/utils";

const gridClass =
  "lg:container-page lg:grid lg:grid-cols-[minmax(0,1fr)_385px] lg:gap-10 lg:py-10";
const mobileSection = "border-border border-b px-5 py-6 lg:hidden";

/** No celular, a foto ocupa o topo no lugar do cabeçalho. */
export function BarbershopLayout({ children }: { children: React.ReactNode }) {
  return (
    <PageTemplate header={<Header withSearch className="hidden lg:block" />}>
      {children}
    </PageTemplate>
  );
}

export function BarbershopTemplate({
  barbershop,
  today,
}: {
  barbershop: BarbershopDetails;
  today: string;
}) {
  const { name, address, imageUrl, description, phones } = barbershop;
  const { rating, reviewCount } = barbershop;
  const reviews = `${reviewCount} ${reviewCount === 1 ? "avaliação" : "avaliações"}`;

  return (
    <div className={gridClass}>
      <div className="min-w-0">
        <div className="relative h-[250px] lg:aspect-[758/485] lg:h-auto">
          <Image
            src={imageUrl}
            alt={`Foto da ${name}`}
            fill
            preload
            sizes="(min-width: 1024px) 760px, 100vw"
            className="object-cover lg:rounded-xl"
          />
          <div className="absolute inset-x-5 top-6 flex justify-between lg:hidden">
            <Button variant="outline" size="icon" asChild>
              <Link href="/" aria-label="Voltar ao início">
                <ChevronLeft aria-hidden />
              </Link>
            </Button>
            <MobileMenu variant="outline" />
          </div>
        </div>

        <div className="border-border flex items-start justify-between gap-4 border-b px-5 py-4 lg:border-0 lg:px-0 lg:py-5">
          <div>
            <h1 className="text-xl font-bold lg:text-3xl">{name}</h1>
            <p className="mt-2 flex items-center gap-2 text-sm">
              <MapPin
                className="fill-primary stroke-background size-4 shrink-0"
                aria-hidden
              />
              {address}
            </p>
            {rating !== null && (
              <p className="mt-2 flex items-center gap-2 text-sm lg:hidden">
                <Star className="fill-primary text-primary size-4" aria-hidden />
                {formatRating(rating)} ({reviews})
              </p>
            )}
          </div>
          {rating !== null && (
            <div className="bg-card hidden shrink-0 rounded-lg px-5 py-2.5 text-center lg:block">
              <p className="flex items-center justify-center gap-2 text-xl">
                <Star className="fill-primary text-primary size-5" aria-hidden />
                {formatRating(rating)}
              </p>
              <p className="text-xs">{reviews}</p>
            </div>
          )}
        </div>

        <section className={mobileSection}>
          <SectionTitle compact>Sobre nós</SectionTitle>
          <p className="text-sm">{description}</p>
        </section>

        <section className="px-5 py-6 lg:px-0">
          <SectionTitle compact>Serviços</SectionTitle>
          <ServiceList barbershop={barbershop} today={today} />
        </section>

        <section className={`${mobileSection} border-t border-b-0`}>
          <SectionTitle compact>Contato</SectionTitle>
          <div className="grid gap-3">
            {phones.map((phone) => (
              <PhoneItem key={phone} phone={phone} />
            ))}
          </div>
        </section>
      </div>

      <div className="hidden lg:block">
        <BarbershopInfo barbershop={barbershop} />
      </div>
    </div>
  );
}

export function BarbershopTemplateSkeleton() {
  return (
    <div className={gridClass} aria-busy>
      <div>
        <Skeleton className="h-[250px] rounded-none lg:aspect-[758/485] lg:h-auto lg:rounded-xl" />
        <Skeleton className="mx-5 my-5 h-8 w-48 lg:mx-0" />
      </div>
      <Skeleton className="hidden h-[640px] lg:block" />
    </div>
  );
}
