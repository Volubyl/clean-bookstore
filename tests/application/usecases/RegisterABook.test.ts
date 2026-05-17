import { it, describe } from "node:test";
import assert from "node:assert";
import { FakeBookRepository } from "../infrastructure/repositories/FakeBookRepository";
import { randBook } from "@ngneat/falso";
import { RegisterABook } from "@/application/use-cases/RegisterABook";
import { CanNotCreateBookError } from "@/domain/errors/CanNotCreateBookError";

describe("Register a book", () => {
  it("should create a book", async () => {
    const bookRepo = new FakeBookRepository();

    const title = randBook().title;

    assert.doesNotReject(
      async () =>
        await new RegisterABook(bookRepo).execute({
          title: title,
        }),
    );
  });

  it("should not create a book - title is missing", async () => {
    const bookRepo = new FakeBookRepository();

    assert.rejects(
      async () =>
        await new RegisterABook(bookRepo).execute({
          title: "",
        }),
      CanNotCreateBookError,
    );
  });
});
