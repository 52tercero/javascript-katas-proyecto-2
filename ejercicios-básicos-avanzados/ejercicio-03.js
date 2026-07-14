// Ejercicio 3 - Operadores aritméticos y asignación
// Comentarios técnicos (español):
// - Evitar variables globales: declarar con `const` o `let` según corresponda.
// - Usar nombres descriptivos y operaciones explícitas para legibilidad.

"use strict";

// 3.1 Multiplicación: 10 * 5
const multiplicandoA = 10;
const multiplicandoB = 5;
const resultadoMultiplicacion = multiplicandoA * multiplicandoB;
console.log(resultadoMultiplicacion);

// 3.2 División: 10 / 2
const dividendo = 10;
const divisor = 2;
const resultadoDivision = dividendo / divisor;
console.log(resultadoDivision);

// 3.3 Resto de la división: 15 % 9
const a = 15;
const b = 9;
const resto = a % b;
console.log(resto);

// 3.4 Asignación para obtener o = 15 con p = 10 y j = 5 (suma)
const p = 10;
const j = 5;
const o = p + j; // 10 + 5 = 15
console.log(o);

// 3.5 Asignación para obtener i = 50 con c = 10 y m = 5 (multiplicación)
const c = 10;
const m = 5;
const i = c * m; // 10 * 5 = 50
console.log(i);
