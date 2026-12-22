import Image from "next/image";
import { siteName } from "@/lib/site";
import { cn } from "@/lib/utils";

export function PromoBanner({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "bg-primary-dark relative flex h-[150px] items-center overflow-hidden rounded-xl px-6",
        className,
      )}
    >
      <p className="text-xl leading-tight font-bold">
        Agende
        <br />
        nos melhores
        <span className="block text-sm font-normal">com {siteName}</span>
      </p>
      <Image
        src="/images/banner-barbeiro.webp"
        alt=""
        width={462}
        height={422}
        loading="eager"
        className="absolute inset-y-0 right-0 h-full w-auto"
      />
    </div>
  );
}
