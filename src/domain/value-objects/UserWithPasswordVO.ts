export class UserWithPasswordVO {
  constructor(
    public id: string,
    public email: string,
    public hashedPassword: string,
  ) {}
}
