import { SignInUserVO } from "@/domain/value-objects/SignInUserVO";
import { ISignInUserBoundary } from "./boundaries/ISignInUserBoundary";
import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { UserDoesNotExistError } from "../errors/UserDoesNotExistError";
import { ICryptographyService } from "../ICryptographyService";
import { PasswordDoesNotMatchError } from "../errors/PasswordDoesNotMatchError";
import { ITokenService } from "@/infrastructure/authentification/ITokenService";

export class SignInUser implements ISignInUserBoundary {
  constructor(
    private userRepository: IUserRepository,
    private tokenService: ITokenService,
    private passwordHasher: ICryptographyService,
  ) {}
  async execute(request: SignInUserVO): Promise<string> {
    const { password, email } = request;

    const user = await this.userRepository.findByEmailWithPassword(email);

    if (!user) {
      throw new UserDoesNotExistError(email);
    }

    if (!(await this.passwordHasher.verify(password, user.hashedPassword))) {
      throw new PasswordDoesNotMatchError();
    }

    return this.tokenService.generateToken({ userId: user.id });
  }
}
