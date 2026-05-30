export class CreateABookVO {
  constructor(
    public title: string,
    public ISBN: string,
    public priceExcludingTax: number,
  ) {}
}
