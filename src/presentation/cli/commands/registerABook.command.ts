import { RegisterABook } from "@/application/use-cases/RegisterABook";
import { JWTTokenService } from "@/infrastructure/authentification/JWTTokenService";
import { LocalSessionService } from "@/infrastructure/session/LocalSessionManagerService";
import { Command } from "commander";

export class RegisterABookCliCommand {
  constructor(
    private readonly program: Command,
    private readonly command: RegisterABook,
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
          const sessionService = new LocalSessionService();
          const token = await sessionService.readToken();
          const { userId } = new JWTTokenService().verifyToken(token);

          await this.command.execute({
            title: name,
            priceExcludingTax: price,
            ISBN,
            userId,
          });
          console.log(`▶ 📚 Well done ${name} has been successfuly registered`);
        } catch (error) {
          console.log(error);
        }
      });
  }
}
