export class SignInUserVO {
  constructor(
    public email: string,
    public password: string,
  ) {
    console.log({ password });
  }
}
