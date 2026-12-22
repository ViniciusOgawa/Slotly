import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // "prisma generate" roda sem banco; os demais comandos exigem DATABASE_URL.
    url: process.env.DATABASE_URL ?? "",
  },
});
