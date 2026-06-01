export class CreateABookVO {
  constructor(
    public readonly title: string,
    public readonly userId: string,
    public readonly ISBN: string,
    public readonly priceExcludingTax: number,
  ) {}
}
