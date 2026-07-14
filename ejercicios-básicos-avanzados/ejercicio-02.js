// Ejercicio 2 - Objetos y concatenación
// Comentarios técnicos (español):
// - Uso de `const` para referencias que no cambian de objeto.
// - Modificación de propiedades de objetos es permitida incluso si la referencia es const.

"use strict";

// 1) Actualizar edad de Luke (mutación de propiedad en objeto)
const jedi = { nombre: "Luke Skywalker", edad: 19 };
jedi.edad = 25; // mutamos la propiedad 'edad' del objeto jedi

// 2) Presentación usando concatenación (string concatenation)
const nombre = "Leia";
const apellido = "Organa";
const edad = 20;

// concatenación clásica en JavaScript (compatible y explícita)
console.log(
  "Soy " + nombre + " " + apellido + ", tengo " + edad + " años y soy una princesa de Alderaan."
);

// 3) Cálculo de precio total de dos sables (acceso a propiedades de objetos)
const sable1 = { nombre: "Shoto de Yoda", precio: 1500 };
const sable2 = { nombre: "Sable de Darth Vader", precio: 2000 };
const precioTotal = sable1.precio + sable2.precio;
console.log("El precio total es:", precioTotal);

// 4) Actualizar precio final de naves usando una variable global (ejemplo didáctico)
let precioBaseGlobal = 10000;
precioBaseGlobal = 25000; // reasignación de la variable global

const nave1 = { nombre: "Ala-X", precioBase: 50000 };
const nave2 = { nombre: "Halcón Milenario", precioBase: 70000 };

// Calculamos el precio final sumando la base global a la base específica
nave1.precioFinal = precioBaseGlobal + nave1.precioBase;
nave2.precioFinal = precioBaseGlobal + nave2.precioBase;

console.log(nave1);
console.log(nave2);
