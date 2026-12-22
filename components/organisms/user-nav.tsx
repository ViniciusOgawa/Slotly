"use client";

import { CircleUserRound } from "lucide-react";
import { Avatar } from "@/components/atoms/avatar";
import { Button } from "@/components/atoms/button";
import { LoginModal } from "@/components/organisms/login-modal";
import { LogoutModal } from "@/components/organisms/logout-modal";
import { useUser } from "@/lib/user-context";

/** Conta no cabeçalho do desktop. */
export function UserNav() {
  const user = useUser();
  if (!user) {
    return (
      <LoginModal
        trigger={
          <Button>
            <CircleUserRound aria-hidden />
            Perfil
          </Button>
        }
      />
    );
  }
  return (
    <LogoutModal
      trigger={
        <Button variant="ghost" className="h-11 px-2" title="Sair da conta">
          <Avatar name={user.name} image={user.image} />
          <span className="max-w-48 truncate">{user.name}</span>
        </Button>
      }
    />
  );
}
