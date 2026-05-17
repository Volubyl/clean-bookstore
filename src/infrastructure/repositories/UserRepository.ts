import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { UserVO } from "@/domain/value-objects/UserVO";
import client from "../database/client";
import { usersTable } from "../database/schema/users.schema";
import { eq } from "drizzle-orm";
import { UserMapper } from "../mappers/user.mapper";
import { User } from "@/domain/entities/User";

export class UserRepository implements IUserRepository {
  constructor(private mapper: UserMapper) {}
  async create(user: User): Promise<string> {
    await client.insert(usersTable).values(this.mapper.toPersistance(user));

    return user.id;
  }
  async findByEmail(email: string): Promise<UserVO | void> {
    const row = await client
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);

    if (row.length > 0) {
      return this.mapper.toDomainObject(row[0]);
    }
  }
}
