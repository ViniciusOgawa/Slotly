import { CalendarDays, CircleUserRound } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/atoms/button";
import { Logo } from "@/components/atoms/logo";
import { SearchForm } from "@/components/molecules/search-form";
import { MobileMenu } from "@/components/organisms/mobile-menu";
import { cn } from "@/lib/utils";

export function Header({
  withSearch,
  className,
}: {
  /** Mostra a busca no cabeçalho do desktop. */
  withSearch?: boolean;
  className?: string;
}) {
  return (
    <header className={cn("border-border border-b", className)}>
      <div className="container-page flex h-[88px] items-center justify-between gap-10 lg:h-24">
        <Logo />
        {withSearch && (
          <div className="hidden max-w-[585px] flex-1 lg:block">
            <SearchForm />
          </div>
        )}
        <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex">
          <Button variant="ghost" asChild>
            <Link href="/agendamentos">
              <CalendarDays aria-hidden />
              Agendamentos
            </Link>
          </Button>
          <Button asChild>
            <Link href="/entrar">
              <CircleUserRound aria-hidden />
              Perfil
            </Link>
          </Button>
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
