import { ICreateBookSellerBoundary } from "@/application/use-cases/boundaries/ICreateBookSellerBoundary";
import { Command } from "commander";

export class CreateBookSellerCLICommand {
  constructor(
    private readonly program: Command,
    private readonly command: ICreateBookSellerBoundary,
  ) {}

  register(): void {
    this.program
      .command("bookseller:create")
      .description("create a bookseller")
      .argument("<book seller email>", "the book seller email")
      .action(async (email) => {
        try {
          await this.command.execute({ email });
          console.log(`▶ 👥 ${email} is now a book seller !`);
        } catch (error) {
          console.log(error);
        }
      });
  }
}
