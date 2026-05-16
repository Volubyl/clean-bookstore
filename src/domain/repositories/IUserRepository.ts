import { Accountant } from "../entities/actors/Accountant";
import { BookSeller } from "../entities/actors/BookSeller";

export interface IUserRepository {
  findById(id: string): Promise<Accountant | BookSeller | void>;
}
