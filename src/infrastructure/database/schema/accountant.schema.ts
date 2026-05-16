import { sqliteTable, text } from "drizzle-orm/sqlite-core";
import { usersTable } from "./users.schema";

export const accountantTable = sqliteTable("accountants", {
  id: text()
    .primaryKey()
    .references(() => usersTable.id),
});
