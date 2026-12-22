import Link from "next/link";
import { cn } from "@/lib/utils";

export function FooterLinks({
  title,
  links,
  className,
}: {
  title: string;
  links: { href: string; label: string }[];
  /** Classes da lista, por exemplo para dividi-la em colunas. */
  className?: string;
}) {
  return (
    <nav aria-label={title}>
      <h2 className="text-xs font-bold uppercase">{title}</h2>
      <ul className={cn("mt-3 grid gap-x-8", className)}>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className="text-muted hover:text-foreground inline-block rounded py-1.5 text-sm transition-colors"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
