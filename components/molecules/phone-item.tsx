"use client";

import { Smartphone } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/atoms/button";

const labels = { idle: "Copiar", copied: "Copiado!", failed: "Não copiou" };

export function PhoneItem({ phone }: { phone: string }) {
  const [status, setStatus] = useState<keyof typeof labels>("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(phone);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2000);
  }

  return (
    <div className="flex items-center gap-2 text-sm">
      <Smartphone className="size-5" aria-hidden />
      <a href={`tel:+55${phone.replace(/\D/g, "")}`} className="flex-1">
        {phone}
      </a>
      <Button variant="secondary" onClick={copy}>
        <span aria-live="polite">{labels[status]}</span>
        <span className="sr-only">telefone {phone}</span>
      </Button>
    </div>
  );
}
