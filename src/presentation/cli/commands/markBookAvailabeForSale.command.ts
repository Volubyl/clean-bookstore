import { MarkBookAvailableForSale } from "@/application/use-cases/MarkBookAvailableForSale";
import { Command } from "commander";

export class MarkBookAvailableForSaleCliCommand {
  constructor(
    private readonly program: Command,
    private readonly command: MarkBookAvailableForSale,
  ) {}

  register(): void {
    this.program
      .command("book:available")
      .description("Mark a book available for sell")
      .argument("bookId", "the book id")
      .action(async (str) => {
        try {
          await this.command.execute({ bookId: str });

          console.log(`▶ 📚 Well done book with ${str} is now available`);
        } catch (error) {
          console.log(error);
        }
      });
  }
}
