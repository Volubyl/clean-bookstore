import { IMarkBookAvailableForSaleBoundary } from "@/application/use-cases/boundaries/IMarkBookAvailableForSaleBoundary copy";
import { Command } from "commander";

export class MarkBookAvailableForSaleCliCommand {
  constructor(
    private readonly program: Command,
    private readonly command: IMarkBookAvailableForSaleBoundary,
  ) {}

  register(): void {
    this.program
      .command("book:available")
      .description("Mark a book available for sell")
      .argument("title", "the book title")
      .action(async (title) => {
        try {
          await this.command.execute({ title });

          console.log(`▶ 📚 Well done book with ${title} is now available`);
        } catch (error) {
          console.log(error);
        }
      });
  }
}
