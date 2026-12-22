import "server-only";
import { connection } from "next/server";
import type { NextAuthOptions } from "next-auth";
import { getServerSession } from "next-auth";
import GoogleProvider, { type GoogleProfile } from "next-auth/providers/google";
import { getPrisma } from "@/lib/prisma";
import type { CurrentUser } from "@/lib/user-context";

const clientId = process.env.GOOGLE_CLIENT_ID;
const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

export const isGoogleConfigured = Boolean(clientId && clientSecret);

export const authOptions: NextAuthOptions = {
  providers:
    clientId && clientSecret
      ? [GoogleProvider({ clientId, clientSecret })]
      : [],
  session: { strategy: "jwt" },
  pages: { signIn: "/entrar", error: "/entrar" },
  callbacks: {
    signIn({ profile }) {
      const google = profile as GoogleProfile | undefined;
      return Boolean(google?.email && google.email_verified);
    },
    async jwt({ token, account, profile }) {
      // "account" só existe no momento do login.
      if (account && profile?.email) {
        const google = profile as GoogleProfile;
        const data = { name: google.name, image: google.picture };
        const user = await getPrisma().user.upsert({
          where: { email: google.email },
          update: data,
          create: { ...data, email: google.email },
          select: { id: true },
        });
        token.sub = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      return session;
    },
  },
};

export async function getCurrentUser(): Promise<CurrentUser | null> {
  await connection();
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;
  const { id, name, email, image } = session.user;
  return {
    id,
    name: name || email || "Cliente",
    email: email ?? "",
    image: image ?? null,
  };
}
