export interface ISessionService {
  storeToken(token: string): Promise<void>;
  readToken(): Promise<string>;
}
