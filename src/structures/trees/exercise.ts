import Node from "./binaryTree/b_tree/binaryNode.ts";
import BinaryTree from "./binaryTree/b_tree/binaryTree.ts";

const b_tree = new BinaryTree();

const node1 = new Node(null, null, 1);
const node2 = new Node(null, null, 2);
const node3 = new Node(null, null, 3);
const node4 = new Node(null, null, 4);
const node5 = new Node(null, null, 5);
const node6 = new Node(null, null, 6);
const node7 = new Node(null, null, 7);
const node8 = new Node(null, null, 8);
const node9 = new Node(null, null, 9);
const node10 = new Node(null, null, 10);

node1.left = node2;
node1.right = node3;

node2.left = node4;
node2.right = node5;

node3.left = node6;
node3.right = node7;

node4.left = node8;
node4.right = node9;

node5.left = node10;

b_tree.root = node1;

b_tree.print();

const searchNode = new Node(null, null, 15);

console.log(b_tree.search(searchNode));
