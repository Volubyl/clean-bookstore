import { Accountant } from "../entities/actors/Accountant";

export interface IAccountantRepository {
  create(accountant: Accountant): Promise<string>;
  findByUserId(id: string): Promise<void | Accountant>;
}
