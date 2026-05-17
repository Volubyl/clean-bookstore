import { IPasswordHasher } from "@/application/IPasswordHasher";
import bcrypt from "bcrypt";

export class BCryptPasswordHasher implements IPasswordHasher {
  private saltRound = 10;

  async hash(word: string): Promise<string> {
    const salt = await bcrypt.genSalt(this.saltRound);
    return bcrypt.hash(word, salt);
  }
}
