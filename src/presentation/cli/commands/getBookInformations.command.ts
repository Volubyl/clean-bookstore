import { Command } from "commander";

import Table from "cli-table3";
import { GetABookFromNameOrISBNVO } from "@/application/use-cases/value-objects/inputs/GetABookFromNameOrISBNVO";
import { IGetABookFromName } from "@/application/use-cases/boundaries/IGetABookFromNameBoundary";

export class GetBookInformationsCLICommand {
  constructor(
    private readonly program: Command,
    private readonly command: IGetABookFromName,
  ) {}

  register(): void {
    this.program
      .command("book:get-informations")
      .description("Get book informations")
      .option("-t, --title <title>", "the book title")
      .option("--ISBN <ISBN>", "the book ISBN")
      .action(async (options) => {
        try {
          const { name, price, ISBN } = await this.command.execute(
            new GetABookFromNameOrISBNVO(options.title, options.ISBN),
          );
          const table = new Table({
            head: ["Titre", "Prix", "ISBN"],
          });

          table.push([name, price, ISBN]);
          console.log(table.toString());
        } catch (error) {
          console.log(error);
        }
      });
  }
}
