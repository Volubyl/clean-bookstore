import { it, describe, before } from "node:test";
import assert from "node:assert";
import { randEmail } from "@ngneat/falso";

import { FakeUserRepository } from "../infrastructure/repositories/FakeUserRepository";
import { CreateAUser } from "@/application/use-cases/CreateAUser";
import { FakePasswordHasher } from "../infrastructure/cryptography/FakePasswordHasher";
import { CreateAUserVO } from "@/domain/value-objects/CreateAUserVO";
import { InvalidEmailError } from "@/application/errors/InvalidEmailError";
import { User } from "@/domain/entities/User";
import { UserWithSameEmailAlreadyExistsError } from "@/application/errors/UserWithSameEmailAlreadyExistsError";
import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { ICryptographyService } from "@/application/ICryptographyService";
import { ICreateAUserBoundary } from "@/application/use-cases/boundaries/ICreateAUserBoundary";

describe("Create a user", () => {
  let repo: IUserRepository;
  let passwordHasher: ICryptographyService;
  let useCase: ICreateAUserBoundary;

  before(() => {
    repo = new FakeUserRepository();
    passwordHasher = new FakePasswordHasher();
    useCase = new CreateAUser(repo, passwordHasher);
  });
  it("should create a user", async () => {
    const userVO = new CreateAUserVO(randEmail(), "fake password");
    assert.doesNotReject(async () => await useCase.execute(userVO));
  });

  it("should not create a user -- invalid email case", async () => {
    const userVO = new CreateAUserVO("fake email", "fake password");

    assert.rejects(
      async () => await useCase.execute(userVO),
      InvalidEmailError,
    );
  });

  it("should not create a user -- email already exists case", async () => {
    const email = "foo@baz.com";

    repo.create(new User(crypto.randomUUID(), email, "hashed-password"));

    const userVO = new CreateAUserVO(email, "fake password");

    assert.rejects(
      async () => await useCase.execute(userVO),
      UserWithSameEmailAlreadyExistsError,
    );
  });
});
