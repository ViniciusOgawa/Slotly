import { Search } from "lucide-react";
import Form from "next/form";
import { Button } from "@/components/ui/button";

export function SearchForm() {
  return (
    <Form action="/barbearias" role="search" className="flex gap-2">
      <input
        type="search"
        name="busca"
        required
        aria-label="Buscar barbearias"
        placeholder="Buscar Barbearias"
        className="border-border bg-card placeholder:text-muted h-9 min-w-0 flex-1 rounded-lg border px-3 text-base lg:text-sm"
      />
      <Button type="submit" size="icon" aria-label="Buscar">
        <Search aria-hidden />
      </Button>
    </Form>
  );
}
