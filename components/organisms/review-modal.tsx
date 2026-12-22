"use client";

import { useState, useTransition } from "react";
import { reviewBarbershop } from "@/app/actions/review-barbershop";
import { Button } from "@/components/atoms/button";
import { Modal, ModalClose } from "@/components/molecules/modal";
import { StarRating } from "@/components/molecules/star-rating";

const errorMessages = {
  login: "Sua sessão expirou. Entre na conta de novo.",
  invalid: "Não foi possível avaliar essa reserva. Atualize a página.",
};

export function ReviewModal({
  bookingId,
  barbershopName,
  currentRating,
  trigger,
  onReviewed,
}: {
  bookingId: string;
  barbershopName: string;
  /** Nota que o cliente já deu para a barbearia. */
  currentRating: number | null;
  trigger: React.ReactNode;
  onReviewed: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState(currentRating);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, startSaving] = useTransition();

  function handleOpenChange(open: boolean) {
    setIsOpen(open);
    setRating(currentRating);
    setError(null);
  }

  function confirm() {
    if (rating === null) return;
    setError(null);
    startSaving(async () => {
      try {
        const result = await reviewBarbershop({ bookingId, rating });
        if (result.ok) {
          setIsOpen(false);
          onReviewed();
        } else {
          setError(errorMessages[result.reason]);
        }
      } catch {
        setError("Não foi possível salvar a avaliação. Tente de novo.");
      }
    });
  }

  return (
    <Modal
      title="Avalie sua experiência"
      description={`Toque nas estrelas para avaliar sua experiência na ${barbershopName}`}
      trigger={trigger}
      open={isOpen}
      onOpenChange={handleOpenChange}
    >
      <StarRating value={rating} onChange={setRating} />
      <ModalClose asChild>
        <Button variant="secondary" className="flex-1">
          Cancelar
        </Button>
      </ModalClose>
      <Button
        className="flex-1"
        disabled={rating === null || isSaving}
        onClick={confirm}
      >
        {isSaving ? "Enviando…" : "Confirmar"}
      </Button>
      <p role="alert" className="text-danger basis-full text-sm empty:hidden">
        {error}
      </p>
    </Modal>
  );
}
