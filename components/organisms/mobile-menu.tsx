"use client";

import { CalendarDays, House, LogIn, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { Suspense } from "react";
import { CategoryIcon } from "@/components/atoms/category-icon";
import { Button } from "@/components/atoms/button";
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
      <Dialog.Close key={href} asChild>
        <Link
          href={href}
          aria-current={active ? "page" : undefined}
          className={cn(itemClass, active && "bg-primary hover:bg-primary")}
        >
          <Icon aria-hidden />
          {label}
        </Link>
      </Dialog.Close>
    );
  });
}

export function MobileMenu() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Abrir menu"
          className="lg:hidden [&_svg]:size-5"
        >
          <Menu aria-hidden />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/70 lg:hidden" />
        <Dialog.Content
          aria-describedby={undefined}
          className="bg-background fixed inset-y-0 right-0 z-50 w-[90%] max-w-sm overflow-y-auto p-5 transition-transform duration-200 lg:hidden starting:translate-x-full"
        >
          <div className="flex h-12 items-center justify-between">
            <Dialog.Title className="text-lg font-bold">Menu</Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Fechar menu">
                <X aria-hidden className="size-5!" />
              </Button>
            </Dialog.Close>
          </div>

          <div className="border-border flex items-center justify-between border-b py-6">
            <p className="text-lg font-bold">Olá. Faça seu login!</p>
            <Dialog.Close asChild>
              <Button size="icon" asChild>
                <Link href="/entrar" aria-label="Fazer login">
                  <LogIn aria-hidden />
                </Link>
              </Button>
            </Dialog.Close>
          </div>

          <nav aria-label="Menu">
            <div className="border-border flex flex-col gap-1 border-b py-6">
              <Suspense>
                <MainLinks />
              </Suspense>
            </div>
            <div className="flex flex-col gap-1 py-6">
              {categories.map(({ slug, label }) => (
                <Dialog.Close key={slug} asChild>
                  <Link href={categoryHref(slug)} className={itemClass}>
                    <CategoryIcon category={slug} />
                    {label}
                  </Link>
                </Dialog.Close>
              ))}
            </div>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
