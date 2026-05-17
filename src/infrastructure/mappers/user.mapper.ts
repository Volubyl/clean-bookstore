import { IMapper } from "./IMapper";
import { InferInsertModel } from "drizzle-orm";

import { usersTable } from "../database/schema/users.schema";
import { UserVO } from "@/domain/value-objects/UserVO";
import { User } from "@/domain/entities/User";

export class UserMapper implements IMapper<
  UserVO,
  Partial<typeof usersTable.$inferInsert>
> {
  toPersistance(entity: User): typeof usersTable.$inferInsert {
    return {
      id: entity.id,
      email: entity.email,
      hashedPassword: entity.hashedPassword,
    };
  }
  toDomainObject(row: InferInsertModel<typeof usersTable>): UserVO {
    return new UserVO(row.id, row.email);
  }
}
