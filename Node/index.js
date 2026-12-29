function ehPar(n) {
  if (n === 0) return true;      // Caso base
  if (n < 0) return ehPar(-n);
  return ehImpar(n - 1);          // Chama ehImpar
}

function ehImpar(n) {
  if (n === 0) return false;   // Caso base
  if (n < 0) return ehImpar(-n);
  return ehPar(n - 1);        // Chama ehPar
}

console.log(ehPar(5)); // false  (4 -> 3 -> 2 -> 1 -> 0)
console.log(ehImpar(5)); // true