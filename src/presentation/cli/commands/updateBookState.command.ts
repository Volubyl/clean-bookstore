import { ISessionService } from "@/application/ISessionService";
import { ITokenService } from "@/application/ITokenService";
import { BookTransitionNotAllowedError } from "@/application/errors/BookTransitionNotAllowedError";
import { IUpdateBookState } from "@/application/use-cases/boundaries/IUpdateBookState";
import { UpdateBookStateVO } from "@/application/use-cases/value-objects/inputs/UpdateBookStateVO";
import { BookTransition } from "@/domain/enum/BookTransition";
import { NotAllowedToPermformActionError } from "@/domain/errors/NotAllowedToPermformActionError";
import { Command } from "commander";

const TRANSITIONS_BY_ALIAS: Record<string, BookTransition> = {
  "make-available": BookTransition.MAKE_AVAILABLE_FOR_SALE,
  "make-available-for-sale": BookTransition.MAKE_AVAILABLE_FOR_SALE,
  withdraw: BookTransition.WITHDRAW,
};

function parseTransition(value: string): BookTransition {
  const transition = TRANSITIONS_BY_ALIAS[value.toLowerCase()];

  if (!transition) {
    throw new BookTransitionNotAllowedError(value);
  }

  return transition;
}

export class UpdateBookStateCLICommand {
  constructor(
    private readonly program: Command,
    private readonly command: IUpdateBookState,
    private readonly sessionService: ISessionService,
    private readonly tokenService: ITokenService,
  ) {}

  register(): void {
    this.program
      .command("book:update-status")
      .description("Fait évoluer l'état d'un livre via une transition")
      .argument("<ISBN>", "l'ISBN du livre")
      .argument(
        "<transition>",
        "la transition à appliquer : 'make-available' | 'withdraw'",
      )
      .action(async (ISBN, transitionValue) => {
        const token = await this.sessionService.readToken();
        const sessionData = this.tokenService.verifyToken(token);

        if (!sessionData || !transitionValue) {
          throw new NotAllowedToPermformActionError();
        }

        try {
          const transition = parseTransition(transitionValue);

          await this.command.execute(
            new UpdateBookStateVO(sessionData.userId, ISBN, transition),
          );
          console.log(
            `▶ 📚 Livre ${ISBN} : transition ${transition} appliquée avec succès`,
          );
        } catch (error) {
          if (error instanceof Error) {
            console.error(`⛔ Erreur : ${error.message}`);
          } else {
            console.error(error);
          }
          process.exitCode = 1;
        }
      });
  }
}
