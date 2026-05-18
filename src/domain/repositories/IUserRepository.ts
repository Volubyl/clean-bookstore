import { User } from "../entities/User";
import { UserVO } from "../value-objects/UserVO";
import { UserWithPasswordVO } from "../value-objects/UserWithPasswordVO";

export interface IUserRepository {
  findByEmail(email: string): Promise<UserVO | void>;
  create(user: User): Promise<string>;
  findByEmailWithPassword(email: string): Promise<UserWithPasswordVO | void>;
}
