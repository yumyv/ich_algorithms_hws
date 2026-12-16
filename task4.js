const arr1 = [100, 112, 256, 349, 770];
const arr2 = [72, 86, 113, 119, 265, 445, 892];

// variant 1
const findKElement1 = (arr1, arr2, k) => {
  const result = [];

  let i = 0;
  let j = 0;

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] <= arr2[j]) {
      result.push(arr1[i]);
      i++;
    } else {
      result.push(arr2[j]);
      j++;
    }
  }

  while (i < arr1.length) {
    result.push(arr1[i]);
    i++;
  }

  while (j < arr2.length) {
    result.push(arr2[j]);
    j++;
  }

  return result[k - 1];
};

console.log(findKElement1(arr1, arr2, 7)); 

// variant 2
const findKElement2 = (arr1, arr2, k) => {
  let i = 0;
  let j = 0;
  let result;

  for (let count = 0; count < k; count++) {
    if (
      i < arr1.length &&
      (j >= arr2.length || arr1[i] <= arr2[j])
    ) {
      result = arr1[i];
      i++;
    } else {
      result = arr2[j];
      j++;
    }
  }

  return result;
};

console.log(findKElement2(arr1, arr2, 7));