"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { Button } from "@/components/atoms/button";
import { GoogleIcon } from "@/components/atoms/google-icon";

export function GoogleLoginButton({
  callbackUrl,
}: {
  /** Para onde voltar depois do login. Por padrão, a página atual. */
  callbackUrl?: string;
}) {
  const [isLoading, setIsLoading] = useState(false);
  return (
    <Button
      variant="outline"
      className="w-full"
      disabled={isLoading}
      onClick={() => {
        setIsLoading(true);
        signIn("google", {
          callbackUrl: callbackUrl ?? window.location.href,
        }).catch(() => setIsLoading(false));
      }}
    >
      <GoogleIcon />
      Google
    </Button>
  );
}
