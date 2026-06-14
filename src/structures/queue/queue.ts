import LinkedList from "../linkedList/doublyLL/linkedList.ts";
import { LinkedListType } from "../linkedList/doublyLL/types.js";
import type { QueueType } from "./types.d.ts";

class Queue implements QueueType {
  list: LinkedListType | null = null;

  constructor() {
    this.list = new LinkedList();
  }

  add(data: unknown) {
    if (!this.list) throw new Error("Queue is not initialized");
    this.list.append(data);
  }

  remove() {
    if (!this.list) throw new Error("Queue is not initialized");
    this.list.delete(0);
  }

  print() {
    if (!this.list) throw new Error("Queue is not initialized");
    this.list.print();
  }
}

export default Queue;
