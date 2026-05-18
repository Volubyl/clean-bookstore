import { IMapper } from "./IMapper";

import { usersTable } from "../database/schema/users.schema";
import { UserVO } from "@/domain/value-objects/UserVO";
import { User } from "@/domain/entities/User";
import { CanNotMapEntityError } from "../errors/CanNotMapEntityError";

export class UserMapper implements IMapper<
  UserVO,
  typeof usersTable.$inferInsert
> {
  toPersistance(entity: User): typeof usersTable.$inferInsert {
    return {
      id: entity.id,
      email: entity.email,
      hashedPassword: entity.hashedPassword,
    };
  }
  toDomainObject({
    id,
    email,
  }: Partial<typeof usersTable.$inferInsert>): UserVO {
    if (!id || !email) {
      throw new CanNotMapEntityError("users");
    }
    return new UserVO(id, email);
  }
}
