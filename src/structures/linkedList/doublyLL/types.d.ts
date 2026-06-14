export interface NodeType {
  prev: NodeType | null;
  next: NodeType | null;
  data: unknown;
}

export interface LinkedListType {
  head: NodeType | null;
  tail: NodeType | null;
  length: number;

  append(data: unknown): void;
  prepend(data: unknown): void;
  insertAt(idx: number, data: unknown): void;
  delete(idx: number): void;
  print(): void;
  length(): number;
}
