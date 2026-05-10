import { sqliteTable, text } from "drizzle-orm/sqlite-core";

export const booksellerTable = sqliteTable("booksellers", {
  id: text().primaryKey().notNull(),
});
