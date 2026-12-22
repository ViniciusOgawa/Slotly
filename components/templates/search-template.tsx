import { SearchForm } from "@/components/molecules/search-form";

export function SearchTemplate({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page py-6 lg:py-10">
      <div className="mb-6 max-w-xl">
        <SearchForm />
      </div>
      {children}
    </div>
  );
}
