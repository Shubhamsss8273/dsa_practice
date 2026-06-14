import { LinkedListType } from "../linkedList/doublyLL/types.js";

export interface QueueType {
  list: LinkedListType | null;

  add(data: unknown): void;
  remove(): void;
}
