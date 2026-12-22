import type { Metadata } from "next";
import { Suspense } from "react";
import { GoogleLoginButton } from "@/components/molecules/google-login-button";
import { PageTemplate } from "@/components/templates/page-template";
import { isGoogleConfigured } from "@/lib/auth";

export const metadata: Metadata = { title: "Entrar" };

type Props = PageProps<"/entrar">;

async function ErrorMessage({ searchParams }: Pick<Props, "searchParams">) {
  const { error } = await searchParams;
  if (!error) return null;
  return (
    <p role="alert" className="text-danger mt-4 text-sm">
      Não foi possível entrar. Tente de novo.
    </p>
  );
}

export default function LoginPage({ searchParams }: Props) {
  return (
    <PageTemplate>
      <div className="container-page flex flex-col items-center py-24 text-center">
        <h1 className="text-xl font-bold">Faça login na plataforma</h1>
        {isGoogleConfigured ? (
          <>
            <p className="text-muted mt-2 mb-5 text-sm">
              Conecte-se usando sua conta do Google
            </p>
            <div className="w-full max-w-[280px]">
              <GoogleLoginButton callbackUrl="/" />
            </div>
            <Suspense>
              <ErrorMessage searchParams={searchParams} />
            </Suspense>
          </>
        ) : (
          <p className="text-muted mt-2 text-sm">
            O login com Google ainda não foi configurado neste site.
          </p>
        )}
      </div>
    </PageTemplate>
  );
}
