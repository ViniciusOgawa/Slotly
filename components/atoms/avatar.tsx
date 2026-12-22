import Image from "next/image";
import { cn } from "@/lib/utils";

export function Avatar({
  name,
  image,
  className,
}: {
  name: string;
  image: string | null;
  className?: string;
}) {
  const classes = cn("size-9 shrink-0 rounded-full", className);
  if (!image) {
    return (
      <span
        aria-hidden
        className={cn(
          classes,
          "bg-primary-dark flex items-center justify-center text-sm font-bold uppercase",
        )}
      >
        {name.charAt(0)}
      </span>
    );
  }
  return (
    <Image
      src={image}
      alt=""
      width={48}
      height={48}
      className={cn(classes, "object-cover")}
    />
  );
}
