// Ejercicio 8 - Manejo de arrays y búsqueda
// Comentarios técnicos (español):
// - Recorrer arrays y comparar longitudes de strings para encontrar el elemento más largo.
// - Se respeta la condición de devolver el primer elemento en caso de empate.

"use strict";

// Array de ejemplo
const avengers = [
  "Hulk",
  "Thor",
  "Iron Man",
  "Captain A.",
  "Spiderman",
  "Captain M.",
];

function findLongestWord(stringList) {
  // Inicializamos con el primer elemento y lo comparamos sucesivamente
  let longest = stringList[0];
  for (let i = 1; i < stringList.length; i++) {
    if (stringList[i].length > longest.length) {
      longest = stringList[i];
    }
  }
  return longest;
}

console.log(findLongestWord(avengers));
