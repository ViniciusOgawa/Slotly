import { Scissors } from "lucide-react";
import Link from "next/link";
import { siteName } from "@/lib/site";

export function Logo() {
  return (
    <Link
      href="/"
      aria-label={`${siteName}, página inicial`}
      className="flex items-center gap-2 rounded text-2xl font-extrabold tracking-tight"
    >
      <Scissors className="text-primary size-6" aria-hidden />
      {siteName}
    </Link>
  );
}
