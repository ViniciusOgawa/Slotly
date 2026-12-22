import { Logo } from "@/components/atoms/logo";
import { BarbershopMap } from "@/components/molecules/barbershop-map";
import { OpeningHours } from "@/components/molecules/opening-hours";
import { PhoneItem } from "@/components/molecules/phone-item";
import type { BarbershopDetails } from "@/lib/barbershops";

/** Cartão lateral exibido no desktop. */
export function BarbershopInfo({
  barbershop,
}: {
  barbershop: BarbershopDetails;
}) {
  const { description, phones, openingHours } = barbershop;
  return (
    <aside className="bg-card h-fit rounded-2xl p-5">
      <BarbershopMap barbershop={barbershop} />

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
