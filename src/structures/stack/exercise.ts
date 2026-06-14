import Stack from "./stack.ts";

const stack = new Stack();

stack.add(1);
stack.add(2);
stack.add(3);
stack.add(4);
stack.add(5);
stack.add(6);
stack.add(7);
stack.add(8);
stack.add(9);
stack.add(10);

stack.print();
console.log("removing items from stack");
stack.remove();
console.log("item removed from the stack");
stack.print();
