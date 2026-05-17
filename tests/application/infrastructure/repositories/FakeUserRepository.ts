import { User } from "@/domain/entities/User";
import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { UserVO } from "@/domain/value-objects/UserVO";

export class FakeUserRepository implements IUserRepository {
  constructor(private users = new Map<string, User>()) {}
  async findByEmail(email: string): Promise<UserVO | void> {
    for (const user of this.users.values()) {
      if (user.email === email) return new UserVO(user.id, user.email);
    }
    return;
  }
  async create(user: User): Promise<string> {
    this.users.set(user.id, user);

    return user.id;
  }
}
