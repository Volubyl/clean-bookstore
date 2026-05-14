import { Command } from "commander";
import { MarkBookAvailableForSaleCliCommand } from "./commands/markBookAvailabeForSale.command";
import { MarkBookAvailableForSale } from "@/application/use-cases/MarkBookAvailableForSale";
import { BookRepository } from "@/infrastructure/repositories/BookRepository";
import { BookMapper } from "@/infrastructure/mappers/book.mapper";
import { RegisterABookCliCommand } from "./commands/registerABook.command";
import { RegisterABook } from "@/application/use-cases/RegisterABook";
const program = new Command();

program
  .name("book")
  .description("Manage your library with some comands")
  .version("0.8.0");

// Dependency injections

const bookMapper = new BookMapper();
const bookrepository = new BookRepository(bookMapper);
const makeABookAvailableForSaleCommand = new MarkBookAvailableForSale(
  bookrepository,
);
const registerABookCommand = new RegisterABook(bookrepository);

// CLI Command registration

new MarkBookAvailableForSaleCliCommand(
  program,
  makeABookAvailableForSaleCommand,
).register();

new RegisterABookCliCommand(program, registerABookCommand).register();

program.parse(process.argv);
