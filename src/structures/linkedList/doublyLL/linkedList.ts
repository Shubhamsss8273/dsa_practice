import type { LinkedListType, NodeType } from "./types.d.ts";
import Node from "./linkNode.js";

class LinkedList implements LinkedListType {
  head: NodeType | null = null;
  tail: NodeType | null = null;
  length = 0;

  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  append(data: unknown) {
    if (!this.head || !this.tail) {
      const newNode = new Node(null, null, data);
      this.head = newNode;
      this.tail = newNode;
    } else {
      const prevNode = this.tail;
      const newNode = new Node(prevNode, null, data);
      prevNode.next = newNode;
      this.tail = newNode;
    }
    this.length += 1;
  }

  prepend(data: unknown) {
    if (!this.head || !this.tail) {
      const newNode = new Node(null, null, data);
      this.head = newNode;
      this.tail = newNode;
    } else {
      const prevNode = this.head;
      const newNode = new Node(null, prevNode, data);
      this.head = newNode;
      prevNode.prev = newNode;
    }
    this.length += 1;
  }

  insertAt(idx: number, data: unknown) {
    let i = 0;
    let currentNode = this.head;
    if (!currentNode) throw new Error("can not insert into empty list");

    while (i < idx) {
      if (!currentNode.next) throw new Error(`Out of range for given list`);
      currentNode = currentNode.next;
      i++;
    }

    const nextNode = currentNode.next;
    const newNode = new Node(currentNode, nextNode, data);
    currentNode.next = newNode;
    newNode.prev = currentNode;
    if (nextNode) nextNode.prev = newNode;
    this.length += 1;
  }

  delete(idx: number): void {
    let i = 1;
    let currentNode = this.head;
    if (!currentNode) throw new Error("can not delete from empty list");

    while (i <= idx) {
      if (!currentNode.next) throw new Error(`Out of range for given list`);
      currentNode = currentNode.next;
      i++;
    }

    const prevNode = currentNode.prev;
    const nextNode = currentNode.next;

    if (!prevNode && nextNode) {
      nextNode.prev = null;
      this.head = nextNode;
    }
    if (!nextNode && prevNode) {
      prevNode.next = null;
      this.tail = prevNode;
    }
    if (nextNode && prevNode) {
      nextNode.prev = prevNode;
      prevNode.next = nextNode;
    }

    if (!nextNode && !prevNode) {
      this.head = null;
      this.tail = null;
    }

    this.length -= 1;
  }

  print() {
    let node = this.head;
    while (node) {
      console.log(node.data);
      node = node.next;
    }
  }

  getLength() {
    return this.length;
  }
}

export default LinkedList;
