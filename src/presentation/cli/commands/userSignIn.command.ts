import { SignInUser } from "@/application/use-cases/SignInUser";
import { LocalSessionService } from "@/infrastructure/session/LocalSessionManagerService";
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
          const token = await this.command.execute({ email, password });
          const sessionStorage = new LocalSessionService();
          sessionStorage.storeToken(token);
          console.log(`▶ 👥  Session started with success ! Enjoy!`);
        } catch (error) {
          console.log(error);
        }
      });
  }
}
