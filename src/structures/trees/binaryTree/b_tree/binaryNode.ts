import type { NodeType } from "./types.d.ts";

class Node implements NodeType {
  left: NodeType | null = null;
  right: NodeType | null = null;
  data: unknown = null;

  constructor(left: NodeType | null, right: NodeType | null, data: unknown) {
    this.left = left;
    this.right = right;
    this.data = data;
  }
}

export default Node;
