// Ejercicio 19 - Filtrado por subcadena en objetos
// Comentarios técnicos (español):
// - Demostración tanto de eliminación in-place recorriendo al revés como de crear un nuevo array filtrado.

"use strict";

const toys = [
  { id: 5, name: "Transformers" },
  { id: 11, name: "LEGO" },
  { id: 23, name: "Hot Wheels" },
  { id: 40, name: "Rascador de gato" },
  { id: 40, name: "FurReal Friends gato interactivo" },
  { id: 60, name: "Nerf Blaster" },
  { id: 71, name: "Sylvanian Families - Familia gato" },
];

// Recorro el array de atrás hacia adelante para poder eliminar elementos (mutación segura)
for (let i = toys.length - 1; i >= 0; i--) {
  if (toys[i].name.includes("gato")) {
    toys.splice(i, 1);
  }
}
console.log(toys);

// Crear un nuevo array sin los juguetes que contengan "gato" (no destructivo)
const toysWithoutCats = toys.filter((toy) => !toy.name.includes("gato"));
console.log(toysWithoutCats);
