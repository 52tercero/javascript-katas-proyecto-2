// Ejercicio 13 - Búsqueda en arrays
// Comentarios técnicos (español):
// - `indexOf` devuelve el índice del primer elemento coincidente o -1 si no existe.
// - Se devuelve un objeto con `found` y `position` para mayor claridad del resultado.

"use strict";

const names = [
  "Peter",
  "Steve",
  "Tony",
  "Natasha",
  "Clint",
  "Logan",
  "Xabier",
  "Bruce",
  "Peggy",
  "Jessica",
  "Marc",
];

function nameFinderAlt(nameList, nameToFind) {
  const index = nameList.indexOf(nameToFind);
  return index !== -1 ? { found: true, position: index } : { found: false };
}
