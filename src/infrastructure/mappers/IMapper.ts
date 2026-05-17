export interface IMapper<Domain, DB> {
  toPersistance(entity: Domain): DB;
  toDomainObject(row: DB): Domain;
}
