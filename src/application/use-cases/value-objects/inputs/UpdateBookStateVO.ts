import { BookState } from "@/domain/enum/BookState";

export class UpdateBookStateVO {
  constructor(
    public readonly userId: string,
    public readonly ISBN: string,
    public readonly targetState: BookState,
  ) {}
}
