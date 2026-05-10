import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const bookTable = sqliteTable("books", {
  id: text().primaryKey().notNull(),
  isAvailableForSale: integer({ mode: "boolean" }).default(false),
});
