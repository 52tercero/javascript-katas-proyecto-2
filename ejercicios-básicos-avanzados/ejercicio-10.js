// Ejercicio 10 - Cálculo de promedio
// Comentarios técnicos (español):
// - Promedio = suma de elementos / cantidad de elementos.
// - Comprobar que la lista no esté vacía para evitar división por cero.

"use strict";

const numbers = [12, 21, 38, 5, 45, 37, 6];

function average(numberList) {
  if (!Array.isArray(numberList) || numberList.length === 0) return 0;
  const sum = numberList.reduce((acc, num) => acc + num, 0);
  return sum / numberList.length;
}

const promedio = average(numbers);
console.log(promedio);
