// Ejercicio 1 - Variables básicas
// Comentarios técnicos (español):
// - Usamos declaraciones explícitas (`const` / `let`) para evitar variables globales implícitas.
// - `const` para valores que no cambian; `let` para valores susceptibles de mutación.

"use strict";

// Nombre del superhéroe (cadena de texto, inmutable en este contexto)
const miSuperheroeFavorito = "Hulk";

// Número favorito (primitiva numérica)
const numeroFavorito = 50;

// Dimensiones: altura y longitud (numéricas)
const altura = 5;
const longitud = 10;

// Suma de dimensiones (operación aritmética básica)
const suma = altura + longitud;

// Salida por consola para verificación (evitar efectos laterales en código real)
console.log(miSuperheroeFavorito);
console.log(numeroFavorito);
console.log(altura);
console.log(longitud);
console.log(suma);
