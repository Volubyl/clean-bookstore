import { InvalidEmailError } from "@/application/errors/InvalidEmailError";
import { IEntity } from "./IEntity";

export class User implements IEntity {
  private emailRegex =
    /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/i;

  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly hashedPassword: string,
  ) {
    this.assertEmailIsValid(email);
  }

  private assertEmailIsValid(email: string) {
    if (!this.emailRegex.test(email)) {
      throw new InvalidEmailError();
    }
  }
}
