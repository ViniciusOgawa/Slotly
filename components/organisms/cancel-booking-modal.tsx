"use client";

import { useState, useTransition } from "react";
import { cancelBooking } from "@/app/actions/cancel-booking";
import { Button } from "@/components/atoms/button";
import { Modal, ModalClose } from "@/components/molecules/modal";

const errorMessages = {
  login: "Sua sessão expirou. Entre na conta de novo.",
  invalid: "Essa reserva não pode mais ser cancelada. Atualize a página.",
};

export function CancelBookingModal({
  bookingId,
  trigger,
  onCancelled,
}: {
  bookingId: string;
  trigger: React.ReactNode;
  onCancelled: () => void;
}) {
  const [error, setError] = useState<string | null>(null);
  const [isCancelling, startCancelling] = useTransition();

  function confirm() {
    setError(null);
    startCancelling(async () => {
      try {
        const result = await cancelBooking(bookingId);
        if (result.ok) return onCancelled();
        setError(errorMessages[result.reason]);
      } catch {
        setError("Não foi possível cancelar. Tente de novo.");
      }
    });
  }

  return (
    <Modal
      title="Cancelar Reserva"
      description="Tem certeza que deseja cancelar esse agendamento?"
      trigger={trigger}
      onOpenChange={() => setError(null)}
    >
      <ModalClose asChild>
        <Button variant="secondary" className="flex-1">
          Voltar
        </Button>
      </ModalClose>
      <Button
        variant="danger"
        className="flex-1"
        disabled={isCancelling}
        onClick={confirm}
      >
        {isCancelling ? "Cancelando…" : "Confirmar"}
      </Button>
      <p role="alert" className="text-danger basis-full text-sm empty:hidden">
        {error}
      </p>
    </Modal>
  );
}
