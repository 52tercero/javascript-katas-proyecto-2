// Ejercicio 22 - Reemplazo condicional en arrays
// Comentarios técnicos (español):
// - Reemplazo in-place de elementos no veganos por frutas, controlando índice para evitar duplicados.

"use strict";

const fruits = ["Strawberry", "Banana", "Orange", "Apple"];

const foodSchedule = [
  { name: "Heura", isVegan: true },
  { name: "Salmon", isVegan: false },
  { name: "Tofu", isVegan: true },
  { name: "Burger", isVegan: false },
  { name: "Rice", isVegan: true },
  { name: "Pasta", isVegan: true },
];

// Índice para llevar control de qué fruta usar siguiente
let fruitIndex = 0;

// Usamos un for para recorrer el array de comidas
for (let i = 0; i < foodSchedule.length; i++) {
  if (!foodSchedule[i].isVegan) {
    foodSchedule[i].name = fruits[fruitIndex];
    foodSchedule[i].isVegan = true; // La fruta es vegana
    fruitIndex++; // Pasamos a la siguiente fruta para evitar duplicados
  }
}

console.log(foodSchedule);
