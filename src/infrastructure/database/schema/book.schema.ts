import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const booksTable = sqliteTable("books", {
  id: text().primaryKey().notNull(),
  title: text().notNull(),
  priceExcludingTax: integer().notNull().default(0),
  ISBN: text().notNull().unique(),
  status: text().notNull(),
});
