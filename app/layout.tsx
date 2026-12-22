import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { getCurrentUser } from "@/lib/auth";
import { siteName } from "@/lib/site";
import { UserProvider } from "@/lib/user-context";
import "./globals.css";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: siteName, template: `%s | ${siteName}` },
  description: "Encontre barbearias e agende seu horário online.",
};

export const viewport: Viewport = { themeColor: "#141518" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={nunito.variable}>
      <body>
        <UserProvider user={getCurrentUser()}>{children}</UserProvider>
      </body>
    </html>
  );
}
