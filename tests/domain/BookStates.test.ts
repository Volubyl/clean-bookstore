import { describe, it } from "node:test";
import assert from "node:assert";

import { BookState } from "@/domain/enum/BookState";
import { IBookState } from "@/domain/IBookState";
import { BookRegisteredState } from "@/domain/BookRegisteredState";
import { BookAvailableForSaleState } from "@/domain/BookAvailableForSaleState";
import { BookWithdrawnState } from "@/domain/BookWithdrawnState";
import { BookStateTransitionNotAllowedError } from "@/domain/errors/BookStateTransitionNotAllowedError";
import { BookAlreadyAvailableForSaleError } from "@/domain/errors/BookAlreadyAvailableForSaleError";

type Action = "markAvailableForSale" | "markWithdrawn";

const allowedTransitions: Array<{
  label: string;
  state: IBookState;
  action: Action;
  expectedState: new () => IBookState;
  expectedStatus: BookState;
}> = [
  {
    label: "Registered -> AvailableForSale",
    state: new BookRegisteredState(),
    action: "markAvailableForSale",
    expectedState: BookAvailableForSaleState,
    expectedStatus: BookState.AVAILABLEFORSALE,
  },
  {
    label: "AvailableForSale -> Withdrawn",
    state: new BookAvailableForSaleState(),
    action: "markWithdrawn",
    expectedState: BookWithdrawnState,
    expectedStatus: BookState.WITHDRAWN,
  },
  {
    label: "Withdrawn -> AvailableForSale",
    state: new BookWithdrawnState(),
    action: "markAvailableForSale",
    expectedState: BookAvailableForSaleState,
    expectedStatus: BookState.AVAILABLEFORSALE,
  },
];

describe("BookState transitions autorisées", () => {
  for (const {
    label,
    state,
    action,
    expectedState,
    expectedStatus,
  } of allowedTransitions) {
    it(`should allow ${label}`, () => {
      const next = state[action]();

      assert.ok(next instanceof expectedState);
      assert.strictEqual(next.status, expectedStatus);
    });
  }

  it("ne modifie pas l'état de départ", () => {
    const initial = new BookAvailableForSaleState();

    initial.markWithdrawn();

    assert.strictEqual(initial.status, BookState.AVAILABLEFORSALE);
  });
});

const forbiddenTransitions: Array<{
  label: string;
  state: IBookState;
  action: Action;
  expectedError: new (...args: never[]) => Error;
  expectedFrom?: BookState;
  expectedTo?: BookState;
}> = [
  {
    label: "Registered -> Withdrawn",
    state: new BookRegisteredState(),
    action: "markWithdrawn",
    expectedError: BookStateTransitionNotAllowedError,
    expectedFrom: BookState.REGISTERED,
    expectedTo: BookState.WITHDRAWN,
  },
  {
    label: "AvailableForSale -> AvailableForSale",
    state: new BookAvailableForSaleState(),
    action: "markAvailableForSale",
    expectedError: BookAlreadyAvailableForSaleError,
  },
  {
    label: "Withdrawn -> Withdrawn",
    state: new BookWithdrawnState(),
    action: "markWithdrawn",
    expectedError: BookStateTransitionNotAllowedError,
    expectedFrom: BookState.WITHDRAWN,
    expectedTo: BookState.WITHDRAWN,
  },
];

describe("BookState transitions interdites", () => {
  for (const { label, state, action, expectedError } of forbiddenTransitions) {
    it(`should refuse ${label}`, () => {
      assert.throws(() => state[action](), expectedError);
    });
  }

  it("indique les états from/to dans l'erreur", () => {
    assert.throws(
      () => new BookRegisteredState().markWithdrawn(),
      (error: unknown) => {
        assert.ok(error instanceof BookStateTransitionNotAllowedError);
        assert.strictEqual(error.from, BookState.REGISTERED);
        assert.strictEqual(error.to, BookState.WITHDRAWN);
        return true;
      },
    );
  });
});
