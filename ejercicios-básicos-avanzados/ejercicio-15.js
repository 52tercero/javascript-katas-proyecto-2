// Ejercicio 15 - Uso de `.includes` en strings
// Comentarios técnicos (español):
// - `.includes` permite verificar si una subcadena existe en una string (sensible a mayúsculas).

"use strict";

const products = [
  "Camiseta de Metallica",
  "Pantalón vaquero",
  "Gorra de beisbol",
  "Camiseta de Basket",
  "Cinturón de Orión",
  "AC/DC Camiseta",
];
for (const product of products) {
  if (product.includes("Camiseta")) {
    console.log(product);
  }
}
