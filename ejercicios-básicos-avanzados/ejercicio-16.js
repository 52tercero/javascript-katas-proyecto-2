// Ejercicio 16 - Bucle for...of
// Comentarios técnicos (español):
// - `for...of` itera valores de iterables (arrays, strings, etc.)

"use strict";

const placesToTravel = [
  "Japon",
  "Venecia",
  "Murcia",
  "Santander",
  "Filipinas",
  "Madagascar",
];
for (const destino of placesToTravel) {
  console.log(destino);
}
