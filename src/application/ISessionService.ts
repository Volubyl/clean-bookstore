export interface ISessionService {
  readToken(): Promise<string>;
  storeToken({ userId }: { userId: string }): Promise<void>;
}
