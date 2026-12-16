// task 1

// Сортировка слиянием основана на принципе разделяй и властвуй. 
// Массив рекурсивно делится пополам, пока не останутся массивы из одного элемента. 
// Затем эти массивы объединяются в отсортированном порядке.

const merge = (left, right) => {
  const result = [];

  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }

  return [...result, ...left.slice(i), ...right.slice(j)];
};

const mergeSort = arr => {
  if (arr.length <= 1) {
    return arr;
  }

  const middle = Math.floor(arr.length / 2);

  const left = mergeSort(arr.slice(0, middle));
  const right = mergeSort(arr.slice(middle));

  return merge(left, right);
};

console.log(mergeSort([]));
console.log(mergeSort([5]));
console.log(mergeSort([5, 4, 3, 2, 1]));
console.log(mergeSort([1, 2, 3, 4]));
console.log(mergeSort([8, 3, 5, 1, 7]));

// task 2

const arr1 = [1, 5, 9];
const arr2 = [2, 4, 8];
const arr3 = [3, 6, 7];

const mergeArrays = arrays => {
  if (arrays.length === 0) {
    return [];
  }

  if (arrays.length === 1) {
    return arrays[0];
  }

  const middle = Math.floor(arrays.length / 2);

  const left = mergeArrays(arrays.slice(0, middle));
  const right = mergeArrays(arrays.slice(middle));

  return merge(left, right);
};

console.log(mergeArrays([arr1, arr2, arr3]));
