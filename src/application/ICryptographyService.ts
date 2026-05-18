export interface ICryptographyService {
  hash(word: string): Promise<string>;
  verify(word: string, hashedWord: string): Promise<boolean>;
}
