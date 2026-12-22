import { Footer } from "@/components/organisms/footer";
import { Header } from "@/components/organisms/header";

/** Estrutura comum a todas as telas: cabeçalho, conteúdo e rodapé. */
export function PageTemplate({
  children,
  header = <Header withSearch />,
}: {
  children: React.ReactNode;
  header?: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      {header}
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
