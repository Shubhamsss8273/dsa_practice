import LinkedList from "./doublyLL/linkedList.ts";

const ll1 = new LinkedList();

ll1.append(1);
ll1.append(2);
ll1.append(5);
ll1.append(9);
ll1.append(6);
ll1.append(3);
ll1.append(8);
ll1.append(7);
ll1.append(9);
ll1.append(2);
ll1.prepend(214);
ll1.append(102);
ll1.append(105);

ll1.insertAt(5, 20365);
ll1.insertAt(7, 20366);

ll1.delete(6);

console.log(`list length: =>`, ll1.getLength());

ll1.print();
