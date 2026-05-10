import { sqliteTable, text } from "drizzle-orm/sqlite-core";

export const accountantTable = sqliteTable("accountants", {
  id: text().primaryKey(),
});
