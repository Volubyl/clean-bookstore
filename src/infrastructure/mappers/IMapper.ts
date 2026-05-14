import { InferInsertModel } from "drizzle-orm";

export interface IMapper<IEntity> {
  toPersistance(entity: IEntity): InferInsertModel<any>;
  toDomainObject(row: any): IEntity;
}
