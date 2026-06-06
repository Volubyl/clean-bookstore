import test from "node:test";
import { FakeUserRepository } from "../infrastructure/repositories/FakeUserRepository";
import { FakePasswordHasher } from "../infrastructure/cryptography/FakePasswordHasher";
import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { ICryptographyService } from "@/application/ICryptographyService";
import { User } from "@/domain/entities/User";
import { randEmail } from "@ngneat/falso";
import assert from "node:assert";
import { SignInUser } from "@/application/use-cases/SignInUser";
import { SignInUserVO } from "@/domain/value-objects/SignInUserVO";
import { UserDoesNotExistError } from "@/application/errors/UserDoesNotExistError";
import { PasswordDoesNotMatchError } from "@/application/errors/PasswordDoesNotMatchError";
import { ITokenService } from "@/infrastructure/authentification/ITokenService";
import { FakeTokenService } from "../infrastructure/cryptography/FakeTokenService";

test("Sign in user", (t) => {
  let userRepository: IUserRepository;
  let tokenService: ITokenService;
  let passwordHasher: ICryptographyService;

  test.before(() => {
    userRepository = new FakeUserRepository();
    tokenService = new FakeTokenService();
    passwordHasher = new FakePasswordHasher();
  });
  t.test("should sign in the user", async () => {
    const email = randEmail();
    const password = "fake-password";
    const user = new User(crypto.randomUUID(), email, password);

    await userRepository.create(user);

    const useCase = new SignInUser(
      userRepository,
      tokenService,
      passwordHasher,
    );

    assert.doesNotReject(async () => {
      await useCase.execute(new SignInUserVO(email, password));
    });

    t.test("should not sign in the user --- user not found", async () => {
      const email = randEmail();
      const password = "fake-password";

      const useCase = new SignInUser(
        userRepository,
        tokenService,
        passwordHasher,
      );

      assert.rejects(async () => {
        await useCase.execute(new SignInUserVO(email, password));
      }, UserDoesNotExistError);
    });

    t.test(
      "should not sign in the user --- password does not match",
      async () => {
        const email = randEmail();
        const password = "fake-password";

        const user = new User(crypto.randomUUID(), email, password);

        await userRepository.create(user);

        const useCase = new SignInUser(
          userRepository,
          tokenService,
          passwordHasher,
        );

        assert.rejects(async () => {
          await useCase.execute(new SignInUserVO(email, "another password"));
        }, PasswordDoesNotMatchError);
      },
    );
  });
});
