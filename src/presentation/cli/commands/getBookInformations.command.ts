import { GetABookFromName } from "@/application/use-cases/GetABookFromName";

import { Command } from "commander";

import Table from "cli-table3";

export class GetBookInformationsCLICommand {
  constructor(
    private readonly program: Command,
    private readonly command: GetABookFromName,
  ) {}

  register(): void {
    this.program
      .command("book:get-informations")
      .description("Get book informations")
      .argument("title", "the book title")
      .action(async (title) => {
        try {
          const { name, price } = await this.command.execute({ name: title });
          const table = new Table({
            head: ["Titre", "Prix"],
          });

          table.push([name, price]);
          console.log(table.toString());
        } catch (error) {
          console.log(error);
        }
      });
  }
}
