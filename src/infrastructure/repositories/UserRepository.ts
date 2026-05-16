import { Accountant } from "@/domain/entities/actors/Accountant";
import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { IUserRepository } from "@/domain/repositories/IUserRepository";

export class UserRepository implements IUserRepository {
  findById(id: string): Promise<Accountant | BookSeller | void> {
    throw new Error("Method not implemented.");
  }
}
