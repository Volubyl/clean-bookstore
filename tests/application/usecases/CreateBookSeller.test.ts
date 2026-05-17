import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";
import { IUserRepository } from "@/domain/repositories/IUserRepository";

import test from "node:test";
import { FakeUserRepository } from "../infrastructure/repositories/FakeUserRepository";
import { FakeBooSellerRepository } from "../infrastructure/repositories/FakeBookSellerRepository";
import { CreateBookSeller } from "@/application/use-cases/CreateBookSeller";
import assert from "node:assert";
import { CreateBookSellerVO } from "@/domain/value-objects/CreateBookSellerVO";
import { UserDoesNotExistError } from "@/application/errors/UserDoesNotExistError";
import { User } from "@/domain/entities/User";
import { randEmail } from "@ngneat/falso";
import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { BookSellerAlreadyExistsError } from "@/application/errors/BookSellerAlreadyExistsError";

test("create a book seller", (t) => {
  let userRepository: IUserRepository;
  let bookSellerRepository: IBookSellerRepository;

  t.before(() => {
    userRepository = new FakeUserRepository();
    bookSellerRepository = new FakeBooSellerRepository();
  });
  t.test("should not create a book seller -- no user found", () => {
    const useCase = new CreateBookSeller(bookSellerRepository, userRepository);

    assert.rejects(async () => {
      await useCase.execute(new CreateBookSellerVO(crypto.randomUUID()));
    }, UserDoesNotExistError);
  });

  t.test(
    "should not create a book seller -- bookseller already exists case",
    () => {
      const userId = crypto.randomUUID();
      const email = randEmail();

      userRepository.create(new User(userId, email, "super-secured-password"));
      bookSellerRepository.create(new BookSeller(crypto.randomUUID(), userId));

      const useCase = new CreateBookSeller(
        bookSellerRepository,
        userRepository,
      );

      assert.rejects(async () => {
        await useCase.execute(new CreateBookSellerVO(email));
      }, BookSellerAlreadyExistsError);
    },
  );

  t.test("should create a book seller", () => {
    const userId = crypto.randomUUID();
    const email = randEmail();

    userRepository.create(new User(userId, email, "super-secured-password"));
    const useCase = new CreateBookSeller(bookSellerRepository, userRepository);

    assert.doesNotReject(async () => {
      await useCase.execute(new CreateBookSellerVO(email));
    });
  });
});
