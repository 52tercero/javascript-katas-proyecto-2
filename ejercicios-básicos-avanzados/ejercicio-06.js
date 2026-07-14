// Ejercicio 6 - Bucles (`for`, `while`) e iteración
// Comentarios técnicos (español):
// - `for` para iteración con contador conocido; `while` para condiciones basadas en estado.
// - Evitar variables globales; declarar contadores con `let`.

"use strict";

/* 1.1 Crea un bucle for que vaya desde 0 a 9 y muestra el valor de i por consola.
 */

for (let i = 0; i < 10; i++) {
  console.log(i);
}

/* 1.2 Crea un bucle for que vaya desde 0 a 9 y muestra el valor de i por consola solo
cuando el resto del numero dividido entre 2 sea 0. */

for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

/* 1.3 Crea un bucle para conseguir dormir contando ovejas.
Este bucle tiene que dar 10 vueltas, es decir, 10 console.log.
Muestra por consola un mensaje diciendo 'Intentando dormir 🐑' en cada vuelta del bucle
y cambia el mensaje en la décima vuelta a '¡Dormido!'. */

let i = 1;

while (i <= 10) {
  if (i < 10) {
    console.log("Intentando dormir 🐑");
  } else {
    console.log("¡Dormido!");
  }
  i++;
}
