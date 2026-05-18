import { SignInUser } from "@/application/use-cases/SignInUser";
import { Command } from "commander";

export class UserSignInCLICommand {
  constructor(
    private readonly program: Command,
    private readonly command: SignInUser,
  ) {}

  register(): void {
    this.program
      .command("user:signin")
      .description("sign in as user")
      .argument("<email>", "your email")
      .argument("<password>", "your password")
      .action(async (email, password) => {
        try {
          await this.command.execute({ email, password });
          console.log(`▶ 👥  Session started with success ! Enjoy!`);
        } catch (error) {
          console.log(error);
        }
      });
  }
}
