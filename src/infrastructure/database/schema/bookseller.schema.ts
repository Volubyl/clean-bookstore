import { sqliteTable, text } from "drizzle-orm/sqlite-core";
import { usersTable } from "./users.schema";
import { relations } from "drizzle-orm";

export const booksellerTable = sqliteTable("booksellers", {
  id: text().primaryKey().notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => usersTable.id),
});

export const bookSellersUserRelation = relations(
  booksellerTable,
  ({ one }) => ({
    user: one(usersTable, {
      fields: [booksellerTable.userId],
      references: [usersTable.id],
    }),
  }),
);
