"use client";

import { Dialog } from "radix-ui";

export const ModalClose = Dialog.Close;

/** Janela pequena no centro da tela. */
export function Modal({
  title,
  description,
  icon,
  trigger,
  open,
  onOpenChange,
  children,
}: {
  title: string;
  description: string;
  icon?: React.ReactNode;
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70" />
        <Dialog.Content className="bg-background fixed top-1/2 left-1/2 z-50 w-[calc(100%-2.5rem)] max-w-[320px] -translate-1/2 rounded-xl p-5 text-center">
          {icon}
          <Dialog.Title className="font-bold">{title}</Dialog.Title>
          <Dialog.Description className="text-muted mt-2 text-sm">
            {description}
          </Dialog.Description>
          <div className="mt-5 flex flex-wrap gap-3">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
