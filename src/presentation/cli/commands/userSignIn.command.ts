import { ISessionService } from "@/application/ISessionService";
import { ISignInUserBoundary } from "@/application/use-cases/boundaries/ISignInUserBoundary";
import { Command } from "commander";

export class UserSignInCLICommand {
  constructor(
    private readonly program: Command,
    private readonly command: ISignInUserBoundary,
    private readonly sessionService: ISessionService,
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
          this.sessionService.storeToken(token);
          console.log(`▶ 👥  Session started with success ! Enjoy!`);
        } catch (error) {
          console.log(error);
        }
      });
  }
}
