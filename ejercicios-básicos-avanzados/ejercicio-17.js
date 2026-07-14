// Ejercicio 17 - Bucle for...in (objetos)
// Comentarios técnicos (español):
// - `for...in` itera sobre propiedades enumerables de un objeto (no recomendado para prototipos).

"use strict";

const alien = {
  name: "Xenomorph",
  species: "Xenomorph XX121",
  origin: "Unknown",
  weight: 180,
};
// Usando for...in para iterar sobre las propiedades del objeto
for (let propiedad in alien) {
  console.log(
    `La propiedad ${propiedad} tiene como valor: ${alien[propiedad]}`
  );
}
