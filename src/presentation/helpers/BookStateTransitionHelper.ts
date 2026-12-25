import { BookTransitionNotAllowedError } from "@/application/errors/BookTransitionNotAllowedError";
import { BookTransition } from "@/domain/enum/BookTransition";

export class BookStateTransitionHelper {
  private TRANSITIONS_BY_ALIAS: Record<string, BookTransition> = {
    "make-available": BookTransition.MAKE_AVAILABLE_FOR_SALE,
    "make-available-for-sale": BookTransition.MAKE_AVAILABLE_FOR_SALE,
    withdraw: BookTransition.WITHDRAW,
  };

  public parseTransition(value: string): BookTransition {
    const transition = this.TRANSITIONS_BY_ALIAS[value.toLowerCase()];

    if (!transition) {
      throw new BookTransitionNotAllowedError(value);
    }

    return transition;
  }
}
