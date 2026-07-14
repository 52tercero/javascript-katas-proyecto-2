// Ejercicio 14 - Contador de repeticiones
// Comentarios técnicos (español):
// - Utilizamos un objeto como mapa para contar ocurrencias.
// - Alternativas: Map para claves no-string o reduce para estilo funcional.

"use strict";

const words = [
  "code",
  "repeat",
  "eat",
  "sleep",
  "code",
  "enjoy",
  "sleep",
  "code",
  "enjoy",
  "sleep",
  "code",
];

function repeatCounter(list) {
  // Usando forEach
  const counter = {};
  list.forEach((word) => {
    counter[word] = (counter[word] || 0) + 1;
  });
  return counter;
}

console.log(repeatCounter(words));
