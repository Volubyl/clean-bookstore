import { User } from "@/domain/entities/User";
import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { UserVO } from "@/domain/value-objects/UserVO";
import { UserWithPasswordVO } from "@/domain/value-objects/UserWithPasswordVO";

export class FakeUserRepository implements IUserRepository {
  constructor(private users = new Map<string, User>()) {}

  private findUser(email: string) {
    for (const user of this.users.values()) {
      if (user.email === email)
        return new User(user.id, user.email, user.hashedPassword);
    }
    return;
  }

  async findByEmailWithPassword(
    email: string,
  ): Promise<UserWithPasswordVO | void> {
    const user = this.findUser(email);

    if (!user) {
      return;
    }

    return new UserWithPasswordVO(user.id, user.email, user.hashedPassword);
  }
  async findByEmail(email: string): Promise<UserVO | void> {
    const user = this.findUser(email);

    if (!user) {
      return;
    }
    return new UserVO(user.id, user.email);
  }
  async create(user: User): Promise<string> {
    this.users.set(user.id, user);

    return user.id;
  }
}
