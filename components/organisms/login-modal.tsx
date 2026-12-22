import { GoogleLoginButton } from "@/components/molecules/google-login-button";
import { Modal } from "@/components/molecules/modal";

export function LoginModal({ trigger }: { trigger: React.ReactNode }) {
  return (
    <Modal
      title="Faça login na plataforma"
      description="Conecte-se usando sua conta do Google"
      trigger={trigger}
    >
      <GoogleLoginButton />
    </Modal>
  );
}
