import Image from "next/image";

/** Mapa ilustrativo com o nome e o endereço da barbearia. */
export function BarbershopMap({
  barbershop: { name, address, imageUrl },
}: {
  barbershop: { name: string; address: string; imageUrl: string };
}) {
  return (
    <div className="relative flex h-[180px] items-end overflow-hidden rounded-lg p-5">
      <Image
        src="/images/mapa.webp"
        alt=""
        fill
        sizes="350px"
        className="object-cover"
      />
      <div className="bg-card relative flex w-full min-w-0 items-center gap-3 rounded-lg px-5 py-3">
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
  );
}
