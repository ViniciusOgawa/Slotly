"use client";

import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import { Button } from "@/components/atoms/button";
import { cn } from "@/lib/utils";

export const SheetClose = Dialog.Close;

/** Painel que abre pela direita. O conteúdo é recriado a cada abertura. */
export function Sheet({
  title,
  trigger,
  open,
  onOpenChange,
  returnFocusTo,
  children,
  className,
}: {
  title: string;
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Quem recebe o foco ao fechar, quando não há "trigger". */
  returnFocusTo?: React.RefObject<HTMLElement | null>;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay
          className={cn("fixed inset-0 z-40 bg-black/70", className)}
        />
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            if (!returnFocusTo) return;
            event.preventDefault();
            returnFocusTo.current?.focus();
          }}
          className={cn(
            "bg-background fixed inset-y-0 right-0 z-50 flex w-[90%] max-w-[370px] flex-col overflow-y-auto transition-transform duration-200 starting:translate-x-full",
            className,
          )}
        >
          <div className="border-border flex h-[88px] shrink-0 items-center justify-between border-b px-5">
            <Dialog.Title className="text-lg font-bold">{title}</Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Fechar">
                <X aria-hidden className="size-5!" />
              </Button>
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
