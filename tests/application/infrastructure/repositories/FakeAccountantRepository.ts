import { Accountant } from "@/domain/entities/actors/Accountant";
import { IAccountantRepository } from "@/domain/repositories/IAccountantRepository";

export class FakeAccountantRepository implements IAccountantRepository {
  constructor(private accountants = new Map<string, Accountant>()) {}
  async findByUserId(id: string): Promise<void | Accountant> {
    for (const accountant of this.accountants.values()) {
      if (accountant.userId === id)
        return new Accountant(accountant.id, accountant.userId);
    }
    return;
  }

  async create(accountant: Accountant): Promise<string> {
    this.accountants.set(accountant.id, accountant);

    return accountant.id;
  }
}
