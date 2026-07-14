// Ejercicio 23 - Clasificación por rangos (duración)
// Comentarios técnicos (español):
// - Clasificar elementos en buckets según rangos numéricos es común. Aquí usamos duración en minutos.

"use strict";

const movies = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
  { name: "Spirited Away", durationInMinutes: 80 },
  { name: "The Matrix", durationInMinutes: 136 },
  { name: "Amélie", durationInMinutes: 110 },
  { name: "Eternal Sunshine of the Spotless Mind", durationInMinutes: 108 },
];

// Inicializar los arrays para cada categoría
const peliculasPequenas = [];
const peliculasMedianas = [];
const peliculasGrandes = [];

// Bucle para recorrer las películas
for (let i = 0; i < movies.length; i++) {
  const movie = movies[i];

  if (movie.durationInMinutes < 100) {
    peliculasPequenas.push(movie);
  } else if (movie.durationInMinutes >= 100 && movie.durationInMinutes < 200) {
    peliculasMedianas.push(movie);
  } else {
    peliculasGrandes.push(movie);
  }
}

console.log("=== PELÍCULAS PEQUEÑAS ===");
console.log(peliculasPequenas);

console.log("\n=== PELÍCULAS MEDIANAS ===");
console.log(peliculasMedianas);

console.log("\n=== PELÍCULAS GRANDES ===");
console.log(peliculasGrandes);
