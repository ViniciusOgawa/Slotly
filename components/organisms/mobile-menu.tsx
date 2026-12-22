"use client";

import { CalendarDays, House, LogIn, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { Button } from "@/components/atoms/button";
import { CategoryIcon } from "@/components/atoms/category-icon";
import { Sheet, SheetClose } from "@/components/molecules/sheet";
import { categories, categoryHref } from "@/lib/categories";
import { cn } from "@/lib/utils";

const itemClass =
  "flex h-11 items-center gap-3 rounded-lg px-4 text-base hover:bg-secondary [&_svg]:size-4";

function MainLinks() {
  const pathname = usePathname();
  const links = [
    { href: "/", label: "Início", icon: House },
    { href: "/agendamentos", label: "Agendamentos", icon: CalendarDays },
  ];
  return links.map(({ href, label, icon: Icon }) => {
    const active = pathname === href;
    return (
      <SheetClose key={href} asChild>
        <Link
          href={href}
          aria-current={active ? "page" : undefined}
          className={cn(itemClass, active && "bg-primary hover:bg-primary")}
        >
          <Icon aria-hidden />
          {label}
        </Link>
      </SheetClose>
    );
  });
}

export function MobileMenu({
  variant = "ghost",
}: {
  variant?: "ghost" | "outline";
}) {
  return (
    <Sheet
      title="Menu"
      className="lg:hidden"
      trigger={
        <Button
          variant={variant}
          size="icon"
          aria-label="Abrir menu"
          className="lg:hidden [&_svg]:size-5"
        >
          <Menu aria-hidden />
        </Button>
      }
    >
      <div className="px-5">
        <div className="border-border flex items-center justify-between border-b py-6">
          <p className="text-lg font-bold">Olá. Faça seu login!</p>
          <SheetClose asChild>
            <Button size="icon" asChild>
              <Link href="/entrar" aria-label="Fazer login">
                <LogIn aria-hidden />
              </Link>
            </Button>
          </SheetClose>
        </div>

        <nav aria-label="Menu">
          <div className="border-border flex flex-col gap-1 border-b py-6">
            <Suspense>
              <MainLinks />
            </Suspense>
          </div>
          <div className="flex flex-col gap-1 py-6">
            {categories.map(({ slug, label }) => (
              <SheetClose key={slug} asChild>
                <Link href={categoryHref(slug)} className={itemClass}>
                  <CategoryIcon category={slug} />
                  {label}
                </Link>
              </SheetClose>
            ))}
          </div>
        </nav>
      </div>
    </Sheet>
  );
}
