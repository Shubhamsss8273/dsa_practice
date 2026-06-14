import type { NodeType } from "./types.d.ts";

class Node implements NodeType {
  prev: NodeType | null = null;
  next: NodeType | null = null;
  data: NodeType | null = null;

  constructor(prev: NodeType | null, next: NodeType | null, data: any) {
    this.prev = prev;
    this.next = next;
    this.data = data;
  }
}

export default Node;
