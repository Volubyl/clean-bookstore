import { ISessionService } from "@/application/ISessionService";
import { IRegisterABookBoundary } from "@/application/use-cases/boundaries/IRegisterABookBoundary";
import { NotAllowedToPermformActionError } from "@/domain/errors/NotAllowedToPermformActionError";
import { ITokenService } from "@/infrastructure/authentification/ITokenService";
import { Command } from "commander";

export class RegisterABookCliCommand {
  constructor(
    private readonly program: Command,
    private readonly command: IRegisterABookBoundary,
    private readonly tokenService: ITokenService,
    private readonly sessionService: ISessionService,
  ) {}

  register(): void {
    this.program
      .command("book:create")
      .description("Mark a book available for sell")
      .argument("<name>", "the book name")
      .argument("<price>", "le prix du livre HTVA")
      .argument("<ISBN>", "le prix du livre HTVA")
      .action(async (name, price, ISBN) => {
        try {
          const token = await this.sessionService.readToken();
          const sessionData = this.tokenService.verifyToken(token);

          if (!sessionData) {
            throw new NotAllowedToPermformActionError();
          }

          await this.command.execute({
            title: name,
            priceExcludingTax: price,
            ISBN,
            userId: sessionData.userId,
          });
          console.log(`▶ 📚 Well done ${name} has been successfuly registered`);
        } catch (error) {
          console.log(error);
        }
      });
  }
}
