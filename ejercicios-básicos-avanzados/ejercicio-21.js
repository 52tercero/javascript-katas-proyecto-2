// Ejercicio 21 - Filtrado por condiciones y agrupación
// Comentarios técnicos (español):
// - Se separan elementos en dos arrays según una condición booleana (edad < 18).
// - Evitar mutaciones innecesarias y usar nombres descriptivos.

"use strict";

const users = [
  { name: "Tony", years: 43 },
  { name: "Peter", years: 18 },
  { name: "Natasha", years: 14 },
  { name: "Bruce", years: 32 },
  { name: "Khamala", years: 16 },
];

// Arrays para almacenar los nombres según la edad
const menoresDeEdad = [];
const mayoresDeEdad = [];

// Bucle para recorrer todos los usuarios
for (let i = 0; i < users.length; i++) {
  if (users[i].years < 18) {
    menoresDeEdad.push(users[i].name);
  } else {
    mayoresDeEdad.push(users[i].name);
  }
}

console.log(`Usuarios menores de edad: ${menoresDeEdad}`);
console.log(`Usuarios mayores de edad: ${mayoresDeEdad}`);
