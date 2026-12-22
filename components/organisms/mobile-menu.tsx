"use client";

import { CalendarDays, House, LogIn, LogOut, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { Avatar } from "@/components/atoms/avatar";
import { Button } from "@/components/atoms/button";
import { CategoryIcon } from "@/components/atoms/category-icon";
import { Sheet, SheetClose } from "@/components/molecules/sheet";
import { LoginModal } from "@/components/organisms/login-modal";
import { LogoutModal } from "@/components/organisms/logout-modal";
import { categories, categoryHref } from "@/lib/categories";
import { useUser } from "@/lib/user-context";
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

function Account() {
  const user = useUser();
  if (!user) {
    return (
      <>
        <p className="text-lg font-bold">Olá. Faça seu login!</p>
        <LoginModal
          trigger={
            <Button size="icon" aria-label="Fazer login">
              <LogIn aria-hidden />
            </Button>
          }
        />
      </>
    );
  }
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar
        name={user.name}
        image={user.image}
        className="border-primary size-12 border-2"
      />
      <div className="min-w-0">
        <p className="truncate font-bold">{user.name}</p>
        <p className="truncate text-xs">{user.email}</p>
      </div>
    </div>
  );
}

function LogoutItem() {
  const user = useUser();
  if (!user) return null;
  return (
    <div className="border-border border-t py-6">
      <LogoutModal
        trigger={
          <button
            type="button"
            className={cn(itemClass, "w-full cursor-pointer")}
          >
            <LogOut aria-hidden />
            Sair da conta
          </button>
        }
      />
    </div>
  );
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
          <Suspense>
            <Account />
          </Suspense>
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
        <Suspense>
          <LogoutItem />
        </Suspense>
      </div>
    </Sheet>
  );
}
