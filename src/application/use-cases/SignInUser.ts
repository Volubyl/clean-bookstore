import { SignInUserVO } from "@/domain/value-objects/SignInUserVO";
import { ISignInUserBoundary } from "./boundaries/ISignInUserBoundary";
import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { ISessionService } from "../ISessionService";
import { UserDoesNotExistError } from "../errors/UserDoesNotExistError";
import { ICryptographyService } from "../ICryptographyService";
import { PasswordDoesNotMatchError } from "../errors/PasswordDoesNotMatchError";

export class SignInUser implements ISignInUserBoundary {
  constructor(
    private userRepository: IUserRepository,
    private sessionService: ISessionService,
    private passwordHasher: ICryptographyService,
  ) {}
  async execute(request: SignInUserVO): Promise<void> {
    const { password, email } = request;

    const user = await this.userRepository.findByEmailWithPassword(email);

    if (!user) {
      throw new UserDoesNotExistError(email);
    }

    if (!(await this.passwordHasher.verify(password, user.hashedPassword))) {
      throw new PasswordDoesNotMatchError();
    }

    this.sessionService.storeToken({ userId: user.id });
  }
}
