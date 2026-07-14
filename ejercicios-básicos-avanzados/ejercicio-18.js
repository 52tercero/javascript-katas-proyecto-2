// Ejercicio 18 - Eliminar elementos por condición en array de objetos
// Comentarios técnicos (español):
// - Para eliminar mientras iteramos es más seguro recorrer de atrás hacia adelante.
// - Alternativa no destructiva: `filter` para crear un nuevo array sin mutar el original.

"use strict";

const placesToTravel = [
  { id: 5, name: "Japan" }, // 0
  { id: 11, name: "Venecia" }, // 1
  { id: 23, name: "Murcia" }, // 2
  { id: 40, name: "Santander" }, // 3
  { id: 44, name: "Filipinas" }, // 4
  { id: 59, name: "Madagascar" }, // 5
];

// Recorro el array de atrás hacia adelante para evitar problemas con los índices
for (let i = placesToTravel.length - 1; i >= 0; i--) {
  if (placesToTravel[i].id === 11 || placesToTravel[i].id === 40) {
    placesToTravel.splice(i, 1);
  }
}

console.log(placesToTravel);
