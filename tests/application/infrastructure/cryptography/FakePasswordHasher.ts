import { ICryptographyService } from "@/application/ICryptographyService";

export class FakePasswordHasher implements ICryptographyService {
  async verify(word: string, hashedWord: string): Promise<boolean> {
    return word === hashedWord;
  }
  async hash(word: string): Promise<string> {
    return word;
  }
}
