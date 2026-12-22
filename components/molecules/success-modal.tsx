import { Check } from "lucide-react";
import { Button } from "@/components/atoms/button";
import { Modal, ModalClose } from "@/components/molecules/modal";

export function SuccessModal(props: {
  title: string;
  description: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Modal
      {...props}
      icon={
        <span className="bg-primary text-background mx-auto mb-6 flex size-[72px] items-center justify-center rounded-full">
          <Check className="size-8" strokeWidth={4} aria-hidden />
        </span>
      }
    >
      <ModalClose asChild>
        <Button variant="secondary" className="flex-1">
          Fechar
        </Button>
      </ModalClose>
    </Modal>
  );
}
