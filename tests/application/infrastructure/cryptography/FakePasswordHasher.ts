import { ICryptographyService } from "@/application/ICryptographyService";

export class FakePasswordHasher implements ICryptographyService {
  async verify(word: string, hashedWord: string): Promise<boolean> {
    console.log({ word, hashedWord });
    return word === hashedWord;
  }
  async hash(word: string): Promise<string> {
    return word;
  }
}
