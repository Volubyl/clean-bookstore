import { Command } from "commander";
import { MarkBookAvailableForSaleCliCommand } from "./commands/markBookAvailabeForSale.command";
import { MarkBookAvailableForSale } from "@/application/use-cases/MarkBookAvailableForSale";
import { BookRepository } from "@/infrastructure/repositories/BookRepository";
import { BookMapper } from "@/infrastructure/mappers/book.mapper";
import { RegisterABookCliCommand } from "./commands/registerABook.command";
import { RegisterABook } from "@/application/use-cases/RegisterABook";
import "dotenv/config";
import { UserSignInCLICommand } from "./commands/userSignIn.command";
import { CreateAUser } from "@/application/use-cases/CreateAUser";
import { UserRepository } from "@/infrastructure/repositories/UserRepository";
import { UserMapper } from "@/infrastructure/mappers/user.mapper";
import { BCryptPasswordHasher } from "@/infrastructure/cryptography/BCryptPasswordHasher";

const program = new Command();

program
  .name("book-manager")
  .description("Manage your library with some comands")
  .version("0.0.0");

const bookMapper = new BookMapper();
const bookrepository = new BookRepository(bookMapper);
const makeABookAvailableForSaleCommand = new MarkBookAvailableForSale(
  bookrepository,
);

const registerABookCommand = new RegisterABook(bookrepository);

const userMapper = new UserMapper();
const userRepository = new UserRepository(userMapper);
const passwordHasher = new BCryptPasswordHasher();

const createAUserCommand = new CreateAUser(userRepository, passwordHasher);

// CLI Command registration

new MarkBookAvailableForSaleCliCommand(
  program,
  makeABookAvailableForSaleCommand,
).register();

new RegisterABookCliCommand(program, registerABookCommand).register();

new UserSignInCLICommand(program, createAUserCommand).register();

program.parse(process.argv);
