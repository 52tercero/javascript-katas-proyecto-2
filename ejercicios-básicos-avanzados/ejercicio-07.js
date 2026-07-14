// Ejercicio 7 - Funciones y utilidades matemáticas
// Comentarios técnicos (español):
// - Las funciones encapsulan comportamiento; `Math.max` devuelve el mayor de los argumentos.
// - Preferir `return` sobre `console.log` dentro de funciones reutilizables; aqui se muestra por consola.

"use strict";

/* Completa esta función para que, al recibir dos números por argumento, te devuelva por consola el más alto de los dos. */

function greaterNumber(numberOne, numberTwo) {
  // Devolvemos el máximo entre los dos argumentos
  console.log(Math.max(numberOne, numberTwo));
}

greaterNumber(5, 15);
