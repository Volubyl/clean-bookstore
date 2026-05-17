export interface IPasswordHasher {
  hash(word: string): Promise<string>;
}
