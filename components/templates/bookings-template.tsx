import { PageTemplate } from "@/components/templates/page-template";

export function BookingsTemplate({ children }: { children: React.ReactNode }) {
  return (
    <PageTemplate>
      <div className="container-page py-6 lg:py-10">
        <h1 className="mb-6 text-xl font-bold lg:text-2xl">Agendamentos</h1>
        {children}
      </div>
    </PageTemplate>
  );
}
