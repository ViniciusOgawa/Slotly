"use client";

import { useUser } from "@/lib/user-context";

export function Greeting() {
  const user = useUser();
  return (
    <>
      Olá,{" "}
      <strong className="font-bold">
        {user ? `${user.name.split(" ")[0]}!` : "Faça seu login!"}
      </strong>
    </>
  );
}
