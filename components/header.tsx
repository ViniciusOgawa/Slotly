import { CalendarDays, CircleUserRound } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="border-border border-b">
      <div className="container-page flex h-[88px] items-center justify-between lg:h-24">
        <Logo />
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
