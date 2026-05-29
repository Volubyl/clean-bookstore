import { sqliteTable, text } from "drizzle-orm/sqlite-core";
import { usersTable } from "./users.schema";
import { relations } from "drizzle-orm";

export const accountantTable = sqliteTable("accountants", {
  id: text()
    .primaryKey()
    .references(() => usersTable.id),

  userId: text("user_id")
    .notNull()
    .references(() => usersTable.id),
});

export const accountantsUserRelation = relations(
  accountantTable,
  ({ one }) => ({
    user: one(usersTable, {
      fields: [accountantTable.userId],
      references: [usersTable.id],
    }),
  }),
);
