export class CreateABookVO {
  constructor(
    public title: string,
    public excludingVATPrice: number,
  ) {}
}
