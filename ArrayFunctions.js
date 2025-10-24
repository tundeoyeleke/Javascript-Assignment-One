// 1. Find Maximum in an array of numbers
function findMax(arr) {
  if (!arr.length) return undefined;
  return arr.reduce((max, current) => (current > max ? current : max), arr[0]);
}

// 2. Find Minimum in an array of numbers
function findMin(arr) {
  if (!arr.length) return undefined;
  return arr.reduce((min, current) => (current < min ? current : min), arr[0]);
}

// 3. Sum of Array
function sumArray(arr) {
  return arr.reduce((sum, current) => sum + current, 0);
}

// 4. Filter Array based on a given condition (predicate)
function filterArray(arr, predicate) {
  // predicate is a function that returns true/false for an element
  return arr.filter(predicate);
}
