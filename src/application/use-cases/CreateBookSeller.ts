import { CreateBookSellerVO } from "@/domain/value-objects/CreateBookSellerVO";
import { ICreateBookSellerBoundary } from "./boundaries/ICreateBookSellerBoundary";
import { IBookSellerRepository } from "@/domain/repositories/IBookSellerRepositiry";
import { IUserRepository } from "@/domain/repositories/IUserRepository";
import { UserDoesNotExistError } from "../errors/UserDoesNotExistError";
import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { BookSellerAlreadyExistsError } from "../errors/BookSellerAlreadyExistsError";

export class CreateBookSeller implements ICreateBookSellerBoundary {
  constructor(
    private repository: IBookSellerRepository,
    private userRepository: IUserRepository,
  ) {}
  async execute(request: CreateBookSellerVO): Promise<{ id: string }> {
    const { email } = request;

    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new UserDoesNotExistError(email);
    }

    const existingBookSeller = await this.repository.findByUserId(user.id);

    if (existingBookSeller) {
      throw new BookSellerAlreadyExistsError(email);
    }

    const id = crypto.randomUUID();

    const bookSeller = new BookSeller(id, user.id);

    this.repository.create(bookSeller);

    return { id };
  }
}
