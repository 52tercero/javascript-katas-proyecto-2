// Ejercicio DOM 05 - Renderizado dinámico de lista con estilo
// Comentarios técnicos (español):
// - Generar contenido HTML dinámico y actualizar el DOM con appendChild e innerHTML.
// - Comprobar existencia de nodos antes de manipularlos para evitar errores.

"use strict";

const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

// Obtener el elemento ul
const albumsList = document.getElementById("albumsList");

if (albumsList) {
  // Crear elementos li dinámicamente
  albums.forEach((album, index) => {
    const li = document.createElement("li");
    li.className = "album-item";

    li.innerHTML = `
          <div class="album-content">
            <span class="album-number">${index + 1}</span>
            <span class="album-title">${album}</span>
            <span class="album-icon">🤘</span>
          </div>
        `;

    albumsList.appendChild(li);
  });

  // Actualizar contador si existe el elemento
  const totalCountEl = document.getElementById("totalCount");
  if (totalCountEl) totalCountEl.textContent = albums.length;
}
