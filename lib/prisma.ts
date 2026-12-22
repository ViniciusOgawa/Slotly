import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/lib/generated/prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL não definida. Copie .env.example para .env e preencha o valor.",
    );
  }
  return new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
}

/** Cria a conexão no primeiro uso, para o build não depender do banco. */
export function getPrisma() {
  return (globalForPrisma.prisma ??= createClient());
}
