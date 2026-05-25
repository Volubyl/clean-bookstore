import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const bookTable = sqliteTable("books", {
  id: text().primaryKey().notNull(),
  title: text().notNull(),
  isAvailableForSale: integer({ mode: "boolean" }).default(false),
  priceExcludingTax: integer().notNull().default(0),
});
