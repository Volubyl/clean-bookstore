import { IInputBoundary } from "./IInputBoundary";

export interface ICreateABookInputBoundary extends IInputBoundary {
  bookId?: string;
  title: string;
}
