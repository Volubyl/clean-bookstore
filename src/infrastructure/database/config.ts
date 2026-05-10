import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "src/infrastructure/database/migrations",
  schema: "src/infrastructure/database/schema",
  dialect: "sqlite",
  dbCredentials: {
    url: process.env.DB_FILE_NAME!,
  },
});
