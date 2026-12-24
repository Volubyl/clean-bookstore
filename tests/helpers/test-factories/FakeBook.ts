import { BookRegisteredState } from "@/domain/BookRegisteredState";
import { Book } from "@/domain/entities/Book";
import { randBook } from "@ngneat/falso";

export const buildOne = ({
  id,
  ISBN,
  title,
  priceExcludingTax,
  state,
}: Partial<Book> = {}) => {
  return new Book(
    id || crypto.randomUUID(),
    ISBN || new Date().getMilliseconds().toString(),
    title || randBook().title,
    priceExcludingTax || 33,
    state || new BookRegisteredState(),
  );
};
