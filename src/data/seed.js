/**
 * Catálogo de géneros literarios disponibles
 * @type {string[]}
 */
export const GENEROS = [
  "Novela",
  "Cuento",
  "Poesía",
  "Ensayo",
  "Ciencia ficción",
  "Técnico",
  "Historia",
  "Otro"
];

/**
 * Datos semilla iniciales para el CRUD
 * Nota: Los IDs serán autogenerados utilizando crypto.randomUUID() al cargarse en localStorage.
 */
export const SEED_BOOKS = [
  {
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    genero: "Novela",
    anio: 1967,
    leido: true
  },
  {
    titulo: "El Aleph",
    autor: "Jorge Luis Borges",
    genero: "Cuento",
    anio: 1949,
    leido: false
  },
  {
    titulo: "Rayuela",
    autor: "Julio Cortázar",
    genero: "Novela",
    anio: 1963,
    leido: false
  }
];
