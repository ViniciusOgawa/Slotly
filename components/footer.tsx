import { siteName } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-card text-muted px-5 py-6 text-xs">
      © 2026 Copyright <strong className="font-bold">{siteName}</strong>
    </footer>
  );
}
