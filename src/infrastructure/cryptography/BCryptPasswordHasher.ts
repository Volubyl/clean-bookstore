import { ICryptographyService } from "@/application/ICryptographyService";
import bcrypt from "bcrypt";

export class BCryptPasswordHasher implements ICryptographyService {
  private saltRound = 10;

  async hash(word: string): Promise<string> {
    const salt = await bcrypt.genSalt(this.saltRound);
    return bcrypt.hash(word, salt);
  }

  async verify(word: string, hashedWord: string): Promise<boolean> {
    return await bcrypt.compare(word, hashedWord);
  }
}
