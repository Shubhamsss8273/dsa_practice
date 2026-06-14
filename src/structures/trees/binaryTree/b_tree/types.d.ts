export interface NodeType {
  left: NodeType | null;
  right: NodeType | null;
  data: unknown;
}

export interface BinaryTreeType {
  root: NodeType | null;
  size: number;

  appendNode(data: unknown, currentNode: NodeType | null): void;
  print(node: NodeType | null): void;
  search(node: NodeType, currentNode: NodeType | null): boolean;
}
