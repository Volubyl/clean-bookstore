import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { IMapper } from "./IMapper";
import { InferInsertModel } from "drizzle-orm";
import { booksellerTable } from "../database/schema/bookseller.schema";
import { usersTable } from "../database/schema/users.schema";
import { User } from "@/domain/entities/User";

type BookSellerWithUser = InferInsertModel<typeof booksellerTable> & {
  user?: InferInsertModel<typeof usersTable>; // Ajoute les champs de l'utilisateur
};

export class BookSellerMapper implements IMapper<BookSeller> {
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
      row.user
        ? new User(row.user.id, row.user.email, row.user.password)
        : undefined,
    );
  }
}
