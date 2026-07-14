// Ejercicio 9 - Suma de elementos en un array
// Comentarios técnicos (español):
// - Mostrar dos enfoques: loop imperativo y `reduce` funcional.
// - `reduce` es más declarativo y conciso para agregaciones.

"use strict";

const numbers = [1, 2, 3, 5, 45, 37, 58];

function sumNumbers(numberList) {
  // Implementación imperativa
  let sum = 0;
  for (let i = 0; i < numberList.length; i++) {
    sum += numberList[i];
  }
  return sum;
}

console.log(sumNumbers(numbers));

// Alternativa usando reduce (más funcional)
function sumNumbersReduce(numberList) {
  return numberList.reduce((acc, num) => acc + num, 0);
}

console.log(sumNumbersReduce(numbers));
