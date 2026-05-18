import { ICreateAUserBoundary } from "./boundaries/ICreateAUserBoundary";

import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { CreateAUserVO } from "@/domain/value-objects/CreateAUserVO";
import { ICryptographyService } from "../ICryptographyService";
import { User } from "@/domain/entities/User";
import { UserWithSameEmailAlreadyExistsError } from "../errors/UserWithSameEmailAlreadyExistsError";

export class CreateAUser implements ICreateAUserBoundary {
  constructor(
    private repository: IUserRepository,
    private cryptoService: ICryptographyService,
  ) {}

  async execute(request: CreateAUserVO): Promise<{ id: string }> {
    const { email, password } = request;

    const storedUser = await this.repository.findByEmail(email);

    if (storedUser) {
      throw new UserWithSameEmailAlreadyExistsError(email);
    }

    const hashedPassword = await this.cryptoService.hash(password);

    const id = crypto.randomUUID();

    await this.repository.create(new User(id, email, hashedPassword));

    return { id };
  }
}
