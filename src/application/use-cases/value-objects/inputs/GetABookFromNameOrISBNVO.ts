import { MustHaveISBNOrNameError } from "@/application/errors/MustHaveISBNOrNameError";

export class GetABookFromNameOrISBNVO {
  constructor(
    public readonly signedInUserId?: string,
    public readonly name?: string,
    public readonly ISBN?: string,
  ) {
    this.assertHasISBNOrName();
  }

  private assertHasISBNOrName() {
    if (!this.ISBN && !this.name) {
      throw new MustHaveISBNOrNameError();
    }
  }
}
