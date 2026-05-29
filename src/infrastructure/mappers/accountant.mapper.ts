import { IMapper } from "./IMapper";
import { accountantTable } from "../database/schema/accountant.schema";
import { Accountant } from "@/domain/entities/actors/Accountant";

type DBAccountant = typeof accountantTable.$inferInsert;

export class AccountantMapper implements IMapper<Accountant, DBAccountant> {
  toPersistance(entity: Accountant): DBAccountant {
    return {
      id: entity.id,
      userId: entity.userId,
    };
  }
  toDomainObject(row: DBAccountant): Accountant {
    return new Accountant(row.id, row.userId);
  }
}
