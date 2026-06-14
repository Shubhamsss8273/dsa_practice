import LinkedList from "../linkedList/doublyLL/linkedList.ts";
import { LinkedListType } from "../linkedList/doublyLL/types.js";

class Stack {
  list: LinkedListType | null = null;

  constructor() {
    this.list = new LinkedList();
  }

  add(data: unknown): void {
    if (!this.list) throw new Error("Stack is not initialized");
    this.list.append(data);
  }

  remove() {
    if (!this.list) throw new Error("Stack is not initialized");
    const index = this.list.length - 1;
    this.list.delete(index);
  }

  print() {
    if (!this.list) throw new Error("Stack is not initialized");
    this.list.print();
  }
}

export default Stack;
