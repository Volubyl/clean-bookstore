import { ISessionService } from "@/application/ISessionService";
import { ITokenService } from "@/application/ITokenService";
import { IUpdateBookState } from "@/application/use-cases/boundaries/IUpdateBookState";
import { UpdateBookStateVO } from "@/application/use-cases/value-objects/inputs/UpdateBookStateVO";
import { NotAllowedToPermformActionError } from "@/domain/errors/NotAllowedToPermformActionError";
import { Command } from "commander";

export class UpdateBookStateCLICommand {
  constructor(
    private readonly program: Command,
    private readonly command: IUpdateBookState,
    private readonly sessionService: ISessionService,
    private readonly tokenService: ITokenService,
  ) {}

  register(): void {
    this.program
      .command("book:update-status")
      .description("update the book status")
      .argument("<ISBN>", "le prix du livre HTVA")
      .argument("<targetState>", "the new book status")
      .action(async (ISBN, targetState) => {
        const token = await this.sessionService.readToken();
        const sessionData = this.tokenService.verifyToken(token);

        if (!sessionData || !targetState) {
          throw new NotAllowedToPermformActionError();
        }
        try {
          await this.command.execute(
            new UpdateBookStateVO(sessionData.userId, ISBN, targetState),
          );
          console.log(`▶ 📚 The book with ISBN ${ISBN} is now ${targetState}`);
        } catch (error) {
          console.log(error);
        }
      });
  }
}
