import { ICreateAUserBoundary } from "@/application/use-cases/boundaries/ICreateAUserBoundary";
import { Command } from "commander";

export class UserSignUpCLICommand {
  constructor(
    private readonly program: Command,
    private readonly command: ICreateAUserBoundary,
  ) {}

  register(): void {
    this.program
      .command("user:signup")
      .description("sign up as user")
      .argument("<email>", "your email")
      .argument("<password>", "your password")
      .action(async (email, password) => {
        try {
          await this.command.execute({ email, password });
          console.log(`▶ 👥  Welcome ! You're now registered with ${email}`);
        } catch (error) {
          console.log(error);
        }
      });
  }
}
