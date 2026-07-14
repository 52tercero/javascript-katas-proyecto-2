# 📚 JavaScript Katas Practice

Repositorio profesional de ejercicios JavaScript organizados en tres categorías progresivas, desde fundamentos hasta patrones avanzados de asincronía y manipulación del DOM.

---

## 🎯 Objetivo General

Desarrollar competencias sólidas en JavaScript mediante ejercicios progresivos que cubren:
- **Lógica de programación** y estructuras de datos
- **Manipulación del DOM** y gestión de eventos
- **Paradigmas modernos**: ES6+, Promises, async/await

---

## 📁 Estructura del Proyecto

```
javascript-katas-practice-master/
│
├── ejercicios-básicos-avanzados/     [42 ejercicios]
│   ├── ejercicio-01.js               → Variables, tipos primitivos, operadores
│   ├── ejercicio-11.js               → Recursión, cálculo factorial
│   ├── ejercicio-20.js               → Deduplicación, Sets, métodos array
│   ├── ejercicio-30.js               → Grouping, conditional logic
│   └── ejercicio-42.js               → Patrones avanzados, reduce, mapping
│
├── ejercicios-dom/                   [5 ejercicios]
│   ├── 01.ejercicio/                 → querySelector, selección de elementos
│   ├── 02.ejercicio/                 → Creación dinámicas de nodos, appendChild
│   ├── 03.ejercicio/                 → Generación de componentes, delete buttons
│   ├── 04.ejercicio/                 → Event listeners, focus/blur/input
│   └── 05.ejercicio/                 → Generación dinámica de listas
│
├── ejercicios-es6-asincronia/        [9 ejercicios]
│   ├── ejercicio-01.js               → Object/Array destructuring
│   ├── ejercicio-02.js               → Spread operator (...)
│   ├── ejercicio-03.js               → map() - transformación de arrays
│   ├── ejercicio-04.js               → filter() - filtrado de datos
│   ├── ejercicio-05/                 → Eventos dinámicos con filter
│   ├── ejercicio-06.js               → reduce() - acumulación
│   ├── ejercicio-07.js               → Composición: filter + find + reduce
│   ├── ejercicio-08/                 → Fetch API + Game of Thrones API
│   └── ejercicio-09/                 → PokeAPI con async/await
│
└── README.md                         → Este archivo
```

---

## 📋 Contenido por Sección

### 1️⃣ **Ejercicios Básicos-Avanzados** (42 archivos)

**Conceptos cubiertos:**
- ✅ Declaración de variables (`const`, `let`, evitar `var`)
- ✅ Tipos primitivos y coerción de tipos
- ✅ Operadores (aritméticos, lógicos, ternarios)
- ✅ Estructuras de control (`if/else`, `switch`, bucles)
- ✅ Arrays y métodos (`map`, `filter`, `reduce`, `forEach`)
- ✅ Objetos y acceso a propiedades
- ✅ Funciones (declaración, flecha, callbacks)
- ✅ Recursión y pensamiento recursivo
- ✅ Sets para deduplicación de datos
- ✅ Grouping y clasificación de datos
- ✅ Reduce para cálculos complejos

**Ejemplo (ejercicio-01.js):**
```javascript
"use strict";

// Variables con const (preferido) y let (si necesita reasignación)
const name = "Usuario";
let count = 0;

// Evitar var - tiene scope global/function, no block-scoped
// var legacy = "antiguo"; // ❌ No usar
```

---

### 2️⃣ **Ejercicios DOM** (5 ejercicios)

**Conceptos cubiertos:**
- ✅ Selectores: `querySelector`, `getElementById`, `getElementsByClassName`
- ✅ Creación de elementos: `createElement`, `appendChild`, `insertBefore`
- ✅ Manipulación de contenido: `textContent`, `innerHTML`, `setAttribute`
- ✅ Event listeners: `click`, `input`, `focus`, `blur`
- ✅ Null checks y manejo defensivo de DOM
- ✅ Event delegation y bubbling

**Patrón de seguridad (null checks):**
```javascript
"use strict";

const element = document.querySelector('.selector');
// ✅ SIEMPRE comprobar que el elemento existe antes de usar
if (element) {
  element.addEventListener('click', handler);
}
```

**Archivos del ejercicio 02 (Ejemplo de bug fix aplicado):**
- `createElement("div1")` ❌ → `createElement("div")` ✅
- `createElement("parrafo2")` ❌ → `createElement("p")` ✅

---

### 3️⃣ **Ejercicios ES6-Asincronía** (9 ejercicios)

**Conceptos cubiertos:**

| Tema | Ejercicio | Descripción |
|------|-----------|-------------|
| **Destructuring** | 01 | Extraer valores de objetos y arrays en variables |
| **Spread Operator** | 02 | Expandir iterables y propiedades (`...`) |
| **map()** | 03 | Transformar arrays manteniendo la longitud |
| **filter()** | 04 | Crear nuevos arrays con elementos que cumplen condición |
| **Eventos + filter()** | 05 | Búsqueda dinámica en tiempo real (input + console) |
| **reduce()** | 06 | Acumular valores en un resultado único |
| **Composición** | 07 | Combinar `filter()` + `find()` + `reduce()` |
| **Fetch API** | 08 | Solicitudes HTTP asincrónicas (Game of Thrones API) |
| **async/await** | 09 | Manejo elegante de Promises (PokeAPI) |

**Ejemplo (reduce para suma):**
```javascript
const exams = [
  { name: "Juan", score: 8 },
  { name: "María", score: 9 },
];

// reduce: (acumulador, elemento) => nuevo_acumulador
const totalScore = exams.reduce((sum, exam) => sum + exam.score, 0);
```

**Ejemplo (async/await):**
```javascript
async function fetchCharacters() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Error al obtener datos");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Error:", error);
  }
}
```

---

## 🚀 Cómo Usar Este Repositorio

### Requisitos
- **Node.js** v14+ (opcional, solo para algunas pruebas)
- **Navegador moderno** con soporte ES6+ (Chrome, Firefox, Safari, Edge)
- **Editor de código**: VS Code recomendado

### Ejecución Local

#### Opción 1: Ejecutar archivos en Node.js
```bash
node ejercicios-básicos-avanzados/ejercicio-01.js
```

#### Opción 2: Abrir en navegador (ejercicios-dom)
```bash
# Navegar a la carpeta del ejercicio
cd ejercicios-dom/01.ejercicio/

# Abrir el archivo index.html en el navegador
# File → Open File → index.html
```

#### Opción 3: Usar Live Server (VS Code Extension)
```
1. Instalar extensión "Live Server" en VS Code
2. Click derecho en index.html → "Open with Live Server"
3. Se abrirá en http://localhost:5500
```

---

## 📝 Estándares de Código Aplicados

Todos los ejercicios siguen estas convenciones:

| Estándar | Descripción | Ejemplo |
|----------|-------------|---------|
| **"use strict"** | Activa modo estricto para detectar errores | Primer línea de cada archivo |
| **const por defecto** | Constantes para inmutabilidad | `const x = 5;` |
| **let solo si necesario** | Variables que se reasignan | `let counter = 0; counter++;` |
| **Evitar var** | Scope confuso, problemático | ❌ No usar |
| **Comments en español** | Explicaciones técnicas detalladas | `// Destructuring del objeto` |
| **Null checks en DOM** | Prevenir errores runtime | `if (element) { ... }` |
| **Arrow functions** | Sintaxis moderna | `const fn = () => {}` |
| **Template literals** | Strings con interpolación | `` `Hola ${name}` `` |

---

## 🧠 Conceptos Clave Explicados

### 1. **const vs let vs var**
```javascript
const PI = 3.14159;        // ✅ Valor constante, no reasignable
let counter = 0;           // ✅ Puede cambiar
counter++;

var legacy = "antiguo";    // ❌ Evitar - scope global/function
```

### 2. **Destructuring**
```javascript
// Objeto
const { name, age } = { name: "Ana", age: 30 };

// Array
const [first, second] = [10, 20];
```

### 3. **Spread Operator (...)**
```javascript
const arr1 = [1, 2];
const arr2 = [3, 4];
const combined = [...arr1, ...arr2]; // [1, 2, 3, 4]

const obj1 = { a: 1 };
const obj2 = { b: 2 };
const merged = { ...obj1, ...obj2 }; // { a: 1, b: 2 }
```

### 4. **Array Methods**
```javascript
// map(): transformar cada elemento
const doubled = [1, 2, 3].map(n => n * 2); // [2, 4, 6]

// filter(): seleccionar elementos
const adults = ages.filter(age => age >= 18);

// reduce(): acumular en un valor
const sum = [1, 2, 3].reduce((acc, n) => acc + n, 0); // 6
```

### 5. **Async/Await**
```javascript
async function getData() {
  try {
    const response = await fetch(URL);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
  }
}
```

---

## 🔧 Mejoras Implementadas

✅ **"use strict"** en todos los archivos (detección de errores)
✅ **Headers técnicos** explicando concepto de cada ejercicio
✅ **Commentarios en español** detallando lógica
✅ **const/let** en lugar de var
✅ **Null checks** en manipulación DOM (prevención de errores)
✅ **Bug fixes**: Tags HTML válidas, navegación segura de propiedades
✅ **Código limpio** y legible con nombres descriptivos

---

## 📚 Recursos Adicionales

- **MDN Web Docs**: https://developer.mozilla.org/es/docs/Web/JavaScript
- **ES6 Features**: https://es6-features.org/
- **PokeAPI**: https://pokeapi.co/
- **Game of Thrones API**: https://thronesapi.com/

---

## 🎓 Progresión Recomendada

1. **Semana 1-2**: Ejercicios 01-15 (básicos)
2. **Semana 2-3**: Ejercicios 16-30 (lógica intermedia)
3. **Semana 3-4**: Ejercicios 31-42 (patrones avanzados)
4. **Semana 4-5**: Ejercicios DOM (01-05)
5. **Semana 5-6**: Ejercicios ES6 (01-09)

---

## 📞 Notas

Este repositorio es una herramienta de aprendizaje. Cada ejercicio incluye:
- Descripción del problema en comentarios
- Solución implementada
- Comentarios técnicos explicativos en español
- Código moderno y profesional (ES6+)

---

**Última actualización**: 2026-07-14  
**Versión**: 2.0 (Completamente refactorizado)  
**Estado**: ✅ Todos los 56 ejercicios documentados y optimizados
