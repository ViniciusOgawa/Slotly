"use client";

import { createContext, use } from "react";

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
};

const UserContext = createContext<Promise<CurrentUser | null> | null>(null);

export function UserProvider({
  user,
  children,
}: {
  user: Promise<CurrentUser | null>;
  children: React.ReactNode;
}) {
  return <UserContext value={user}>{children}</UserContext>;
}

/** Usuário logado ou null. Quem usa precisa estar dentro de um <Suspense>. */
export function useUser() {
  const user = use(UserContext);
  if (!user) throw new Error("useUser precisa do UserProvider.");
  return use(user);
}
