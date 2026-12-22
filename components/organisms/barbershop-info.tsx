import Image from "next/image";
import { Logo } from "@/components/atoms/logo";
import { OpeningHours } from "@/components/molecules/opening-hours";
import { PhoneItem } from "@/components/molecules/phone-item";
import type { BarbershopDetails } from "@/lib/barbershops";

/** Cartão lateral exibido no desktop. */
export function BarbershopInfo({
  barbershop,
}: {
  barbershop: BarbershopDetails;
}) {
  const { name, address, imageUrl, description, phones, openingHours } =
    barbershop;
  return (
    <aside className="bg-card h-fit rounded-2xl p-5">
      <div className="relative flex h-[180px] items-end overflow-hidden rounded-lg p-5">
        <Image
          src="/images/mapa.webp"
          alt=""
          fill
          sizes="350px"
          className="object-cover"
        />
        <div className="bg-card relative flex w-full items-center gap-3 rounded-lg px-5 py-3">
          <Image
            src={imageUrl}
            alt=""
            width={48}
            height={48}
            className="size-12 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0">
            <p className="truncate font-bold">{name}</p>
            <p className="truncate text-xs">{address}</p>
          </div>
        </div>
      </div>

      <h2 className="mt-6 text-sm font-bold uppercase">Sobre nós</h2>
      <p className="text-muted mt-3 text-sm">{description}</p>
      <div className="border-border my-5 grid gap-2.5 border-y py-5">
        {phones.map((phone) => (
          <PhoneItem key={phone} phone={phone} />
        ))}
      </div>
      <OpeningHours hours={openingHours} />
      <div className="border-border mt-5 flex items-center justify-between border-t pt-8 pb-3 text-sm">
        Em parceria com
        <Logo />
      </div>
    </aside>
  );
}
