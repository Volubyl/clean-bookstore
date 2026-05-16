export interface ITokenService {
  generateToken(payload: { userId: string }): string;
  verifyToken(token: string): void;
}
