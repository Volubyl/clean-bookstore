import { CreateAUser } from "@/application/use-cases/CreateAUser";
import { Command } from "commander";

export class UserSignInCLICommand {
  constructor(
    private readonly program: Command,
    private readonly command: CreateAUser,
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
          console.log(`▶ 👥  Welcome ! You're now registered with ${email}`);
        } catch (error) {
          console.log(error);
        }
      });
  }
}
