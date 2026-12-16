// task 1

const fibonacciRecursive = n => {
  if (n <= 1) {
    return n;
  }

  return fibonacciRecursive(n - 1) + fibonacciRecursive(n - 2);
};

console.log(fibonacciRecursive(4)); 
console.log(fibonacciRecursive(8)); 

const fibonacciIterative = n => {
  if (n <= 1) {
    return n;
  }

  let a = 0;
  let b = 1;

  for (let i = 2; i <= n; i++) {
    const sum = a + b;

    a = b;
    b = sum;
  }

  return b;
};

console.log(fibonacciIterative(4));
console.log(fibonacciIterative(8));

// task 2

// Ханойская башня — головоломка, в которой необходимо переместить все диски с первого стержня на третий, используя второй как вспомогательный.
// Обозначим стержни:
// - A — начальный.
// - B — вспомогательный.
// - C — конечный.
// Чтобы переместить n дисков:
// 1. Перемещаем n - 1 дисков с A на B, используя C.
// 2. Перемещаем самый большой диск с A на C.
// 3. Перемещаем n - 1 дисков с B на C, используя A.
// Первый и третий шаги представляют собой ту же задачу, но с меньшим количеством дисков. Поэтому рекурсия здесь удобна.

const hanoi = (n, from, to, aux) => {
  if (n === 0) {
    return;
  }

  hanoi(n - 1, from, aux, to);

  console.log(`Move disk ${n}: ${from} => ${to}`);

  hanoi(n - 1, aux, to, from);
};

hanoi(3, 'A', 'C', 'B');
