import Image from "next/image";
import { formatPrice } from "@/lib/utils";

type ServiceCardProps = {
  name: string;
  description: string;
  priceInCents: number;
  imageUrl: string;
  /** Botão exibido ao lado do preço. */
  action: React.ReactNode;
};

export function ServiceCard({
  name,
  description,
  priceInCents,
  imageUrl,
  action,
}: ServiceCardProps) {
  return (
    <article className="border-border bg-card flex h-full gap-3 rounded-2xl border p-3">
      <Image
        src={imageUrl}
        alt=""
        width={110}
        height={110}
        className="size-[110px] shrink-0 rounded-lg object-cover"
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-sm font-bold">{name}</h3>
        <p className="text-muted mt-1 text-sm">{description}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <p className="text-primary text-sm font-bold">
            {formatPrice(priceInCents)}
          </p>
          {action}
        </div>
      </div>
    </article>
  );
}
