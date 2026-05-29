import { RegisterABook } from "@/application/use-cases/RegisterABook";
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
      .action(async (name, price) => {
        try {
          await this.command.execute({ title: name, priceExcludingTax: price });
          console.log(`▶ 📚 Well done ${name} has been successfuly registered`);
        } catch (error) {
          console.log(error);
        }
      });
  }
}
