import { BookSeller } from "@/domain/entities/actors/BookSeller";
import { eq } from "drizzle-orm";
import client from "../database/client";
import { IAccountantRepository } from "@/domain/repositories/IAccountantRepository";
import { AccountantMapper } from "../mappers/accountant.mapper";
import { accountantTable } from "../database/schema/accountant.schema";

export class AccountantRespository implements IAccountantRepository {
  constructor(private mapper: AccountantMapper) {}
  async findByUserId(id: string): Promise<void | BookSeller> {
    const row = await client
      .select()
      .from(accountantTable)
      .where(eq(accountantTable.userId, id))
      .limit(1);

    if (row.length === 0) {
      return;
    }
    return this.mapper.toDomainObject(row[0]);
  }
  async create(bookSeller: BookSeller): Promise<string> {
    await client
      .insert(accountantTable)
      .values(this.mapper.toPersistance(bookSeller));
    return bookSeller.id;
  }
}
