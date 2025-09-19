import { defineConfig } from "drizzle-kit";
import { env } from "@/env/server";

export default defineConfig({
  out: './src/server/db/drizzle',
  schema: './src/server/db/schema/index.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: env.DATABASE_URL,
  },
});