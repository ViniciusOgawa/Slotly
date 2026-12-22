import { SearchForm } from "@/components/molecules/search-form";
import { PageTemplate } from "@/components/templates/page-template";

export function SearchTemplate({ children }: { children: React.ReactNode }) {
  return (
    <PageTemplate>
      <div className="container-page py-6 lg:py-10">
        <div className="mb-6 lg:hidden">
          <SearchForm />
        </div>
        {children}
      </div>
    </PageTemplate>
  );
}
