import Node from "./binaryNode.ts";
import type { BinaryTreeType, NodeType } from "./types.d.ts";

class BinaryTree implements BinaryTreeType {
  root: NodeType | null = null;
  size: number = 0;

  constructor() {
    this.root = null;
  }

  appendNode(data: unknown, currentNode = this.root): void {
    if (!currentNode) {
      const newNode = new Node(null, null, data);
      currentNode = newNode;
      return;
    }

    if (!currentNode.left) {
      this.appendNode(data, currentNode.left);
      return;
    }
    if (!currentNode.right) {
      this.appendNode(data, currentNode.right);
    }
  }

  print(node = this.root): void {
    if (!node) return;
    console.log(node.data);

    this.print(node.left);
    this.print(node.right);
  }

  search(node: NodeType, currentNode = this.root): boolean {
    if (!currentNode) return false;

    if (currentNode.data === node.data) return true;
    const nodeInLeftSubTree = this.search(node, currentNode.left);
    if (nodeInLeftSubTree) return true;

    const nodeInRightSubTree = this.search(node, currentNode.right);
    return nodeInRightSubTree;
  }
}

export default BinaryTree;
