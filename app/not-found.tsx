import Link from "next/link";
import { Button } from "@/components/atoms/button";
import { PageTemplate } from "@/components/templates/page-template";

export default function NotFound() {
  return (
    <PageTemplate>
      <div className="container-page flex flex-col items-center gap-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Página não encontrada</h1>
        <p className="text-muted text-sm">
          Ela não existe ou ainda está em construção.
        </p>
        <Button asChild>
          <Link href="/">Voltar ao início</Link>
        </Button>
      </div>
    </PageTemplate>
  );
}
