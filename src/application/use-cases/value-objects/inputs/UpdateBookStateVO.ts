import { BookTransition } from "@/domain/enum/BookTransition";

export class UpdateBookStateVO {
  constructor(
    public readonly userId: string,
    public readonly ISBN: string,
    public readonly transition: BookTransition,
  ) {}
}
