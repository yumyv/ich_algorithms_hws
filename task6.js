// task 1

// Быстрая сортировка основана на принципе разделяй и властвуй.
// 1. Выбираем опорный элемент, например средний элемент массива.
// 2. Разделяем элементы на меньшие, равные и большие относительно опорного.
// 3. Сортируем полученные подмассивы.
// 4. Объединяем результаты в один отсортированный массив.
// Отдельно выделяем равные элементы, чтобы не потерять повторяющиеся значения.

const quickSort = arr => {
  if (arr.length <= 1) {
    return arr;
  }

  const pivot = arr[Math.floor(arr.length / 2)];

  const left = arr.filter((num) => num < pivot);
  const equal = arr.filter((num) => num === pivot);
  const right = arr.filter((num) => num > pivot);

  return [...quickSort(left), ...equal, ...quickSort(right)];
};

console.log(quickSort([8, 3, 5, 1, 7, 5]));

// task 2

const quickSortIterative = arr => {
  const stack = [arr];
  const result = [];

  while (stack.length > 0) {
    const current = stack.pop();

    if (current.length <= 1) {
      result.push(...current);
      continue;
    }

    const pivot = current[Math.floor(current.length / 2)];

    const left = current.filter((num) => num < pivot);
    const equal = current.filter((num) => num === pivot);
    const right = current.filter((num) => num > pivot);

    stack.push(right, ...equal.map((num) => [num]), left);
  }

  return result;
};

console.log(quickSortIterative([8, 3, 5, 1, 7, 5]));
