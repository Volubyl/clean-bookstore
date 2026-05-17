import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { IMapper } from "./IMapper";
import { booksellerTable } from "../database/schema/bookseller.schema";
import { usersTable } from "../database/schema/users.schema";
import { UserVO } from "@/domain/value-objects/UserVO";

type BookSellerWithUser = typeof booksellerTable.$inferInsert & {
  user?: typeof usersTable.$inferInsert;
};

export class BookSellerMapper implements IMapper<
  BookSeller,
  BookSellerWithUser
> {
  toPersistance(entity: BookSeller): BookSellerWithUser {
    return {
      id: entity.id,
      userId: entity.userId,
    };
  }
  toDomainObject(row: BookSellerWithUser): BookSeller {
    return new BookSeller(
      row.id,
      row.userId,
      row.user ? new UserVO(row.user.id, row.user.email) : undefined,
    );
  }
}
