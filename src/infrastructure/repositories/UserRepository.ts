import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { UserVO } from "@/domain/value-objects/UserVO";
import client from "../database/client";
import { usersTable } from "../database/schema/users.schema";
import { eq, getTableColumns } from "drizzle-orm";
import { UserMapper } from "../mappers/user.mapper";
import { User } from "@/domain/entities/User";
import { UserWithPasswordVO } from "@/domain/value-objects/UserWithPasswordVO";

export class UserRepository implements IUserRepository {
  constructor(private mapper: UserMapper) {}
  async findByEmailWithPassword(
    email: string,
  ): Promise<UserWithPasswordVO | void> {
    const row = await client
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);

    if (row.length === 0) {
      return;
    }

    const { hashedPassword, id } = row[0];

    return new UserWithPasswordVO(id, email, hashedPassword);
  }
  async create(user: User): Promise<string> {
    await client.insert(usersTable).values(this.mapper.toPersistance(user));

    return user.id;
  }
  async findByEmail(email: string): Promise<UserVO | void> {
    //We don't want the hashed password to be leaked in the app
    // so we exclude it from the select query
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { hashedPassword, ...rest } = getTableColumns(usersTable);
    const row = await client
      .select(rest)
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);

    if (row.length > 0) {
      return this.mapper.toDomainObject(row[0]);
    }
  }
}
