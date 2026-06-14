import Queue from "./queue.ts";

const queue = new Queue();

queue.add(5);
queue.add(6);
queue.add(7);
queue.add(8);
queue.add(9);
queue.add(10);
queue.add(11);
queue.add(12);

queue.print();
console.log("now removing the item from queue");
queue.remove();

console.log("item removed from queue");
queue.print();
