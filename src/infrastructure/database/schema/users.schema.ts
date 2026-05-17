import { relations } from "drizzle-orm";
import { sqliteTable, text } from "drizzle-orm/sqlite-core";
import { booksellerTable } from "./bookseller.schema";

export const usersTable = sqliteTable("users", {
  id: text().primaryKey(),
  email: text().notNull().unique(),
  hashedPassword: text().notNull(),
});

export const userRelations = relations(usersTable, ({ one }) => ({
  bookseller: one(booksellerTable, {
    fields: [usersTable.id],
    references: [booksellerTable.userId],
  }),
}));
