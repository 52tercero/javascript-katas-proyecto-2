// Ejercicio 12 - Eliminar duplicados
// Comentarios técnicos (español):
// - Usamos `Set` para filtrar duplicados, ya que `Set` almacena valores únicos.
// - Convertimos entre Array y Set manteniendo orden relativo de la primera aparición.

"use strict";

const duplicates = [
  "sushi",
  "pizza",
  "burger",
  "potatoe",
  "pasta",
  "ice-cream",
  "pizza",
  "chicken",
  "onion rings",
  "pasta",
  "soda",
];

function removeDuplicates(list) {
  return [...new Set(list)];
}

console.log("Sin duplicados (Set):", removeDuplicates(duplicates));
