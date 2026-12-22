import { Search } from "lucide-react";
import Form from "next/form";
import { Button } from "@/components/atoms/button";
import { Input } from "@/components/atoms/input";

export function SearchForm() {
  return (
    <Form action="/barbearias" role="search" className="flex gap-2">
      <Input
        type="search"
        name="busca"
        required
        aria-label="Buscar barbearias"
        placeholder="Buscar Barbearias"
      />
      <Button type="submit" size="icon" aria-label="Buscar">
        <Search aria-hidden />
      </Button>
    </Form>
  );
}
