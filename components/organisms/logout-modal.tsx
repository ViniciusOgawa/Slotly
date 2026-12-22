"use client";

import { signOut } from "next-auth/react";
import { Button } from "@/components/atoms/button";
import { Modal, ModalClose } from "@/components/molecules/modal";

export function LogoutModal({ trigger }: { trigger: React.ReactNode }) {
  return (
    <Modal
      title="Sair"
      description="Deseja mesmo sair da plataforma?"
      trigger={trigger}
    >
      <ModalClose asChild>
        <Button variant="secondary" className="flex-1">
          Cancelar
        </Button>
      </ModalClose>
      <Button
        variant="danger"
        className="flex-1"
        onClick={() => signOut({ callbackUrl: "/" })}
      >
        Sair
      </Button>
    </Modal>
  );
}
