class Stack {
  constructor() {
    this.items = [];
  }

  empty() {
    return this.items.length === 0;
  }

  push(element) {
    this.items.push(element);
  }

  pop() {
    return this.items.pop();
  }

  peek() {
    return this.items[this.items.length - 1];
  }

  search(element) {
    for (let i = this.items.length - 1; i >= 0; i--) {
     if (this.items[i] === element) {
        return this.items.length - i;
      }
    }

    return -1;
  }
}

const stack = new Stack();

console.log(stack.empty());

stack.push(10);
stack.push(20);
stack.push(30);

console.log(stack.items);

console.log(stack.empty());

console.log(stack.peek());

console.log(stack.search(30));
console.log(stack.search(20));
console.log(stack.search(10));

console.log(stack.pop());

console.log(stack.items);
console.log(stack.peek());
