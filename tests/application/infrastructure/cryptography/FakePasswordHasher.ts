import { IPasswordHasher } from "@/application/IPasswordHasher";

export class FakePasswordHasher implements IPasswordHasher {
  async hash(word: string): Promise<string> {
    return word;
  }
}
