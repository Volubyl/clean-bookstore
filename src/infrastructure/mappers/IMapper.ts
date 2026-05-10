export interface IMapper<IEntity> {
  toPersistance(entity: IEntity): any;
  toDomainObject(row: any): IEntity;
}
