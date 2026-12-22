import Link from "next/link";
import { Button } from "@/components/atoms/button";
import { Logo, LogoSymbol } from "@/components/atoms/logo";
import { FooterLinks } from "@/components/molecules/footer-links";
import { categories, categoryHref } from "@/lib/categories";
import { siteName } from "@/lib/site";

const pages = [
  { href: "/", label: "Início" },
  { href: "/barbearias", label: "Barbearias" },
  { href: "/agendamentos", label: "Agendamentos" },
];

const services = categories.map(({ slug, label }) => ({
  href: categoryHref(slug),
  label,
}));

export function Footer() {
  return (
    <footer className="border-border bg-card relative isolate overflow-hidden border-t">
      <LogoSymbol className="fill-primary/5 absolute -top-10 -right-24 -z-10 hidden h-[480px] rotate-12 lg:block" />

      <div className="container-page grid grid-cols-2 gap-x-8 gap-y-10 py-10 lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:gap-x-24 lg:py-14">
        <div className="col-span-2 flex flex-col items-start gap-4 lg:col-span-1">
          <Logo />
          <p className="text-muted max-w-[320px] text-sm">
            Encontre uma barbearia, escolha o horário e reserve em poucos
            toques.
          </p>
          <Button asChild>
            <Link href="/barbearias">Encontrar barbearia</Link>
          </Button>
        </div>
        <FooterLinks title="Navegue" links={pages} />
        <FooterLinks
          title="Serviços"
          links={services}
          className="lg:grid-flow-col lg:grid-rows-3"
        />
      </div>

      <div className="border-border border-t">
        <p className="container-page text-muted py-5 text-xs">
          © 2026 Copyright <strong className="font-bold">{siteName}</strong>
        </p>
      </div>
    </footer>
  );
}
