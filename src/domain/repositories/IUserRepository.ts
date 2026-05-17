import { User } from "../entities/User";
import { UserVO } from "../value-objects/UserVO";

export interface IUserRepository {
  findByEmail(email: string): Promise<UserVO | void>;
  create(user: User): Promise<string>;
}
