// 1. Factorial of a given non-negative integer
function factorial(n) {
  if (n < 0) return undefined; // or throw error depending on your style
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// 2. Prime Number Check
function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

// 3. Fibonacci Sequence up to a given number of terms
// Note: The sequence is defined such that each term is the sum of the two preceding ones.  [oai_citation:0‡Wikipedia](https://en.wikipedia.org/wiki/Fibonacci_sequence?utm_source=chatgpt.com)
function fibonacci(nTerms) {
  if (nTerms <= 0) return [];
  if (nTerms === 1) return [0];
  const seq = [0, 1];
  while (seq.length < nTerms) {
    const length = seq.length;
    seq.push(seq[length - 1] + seq[length - 2]);
  }
  return seq;
}
