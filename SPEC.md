# SPEC.md — CRUD de Gestión de Libros con React JS

> **Documento de Especificación Técnica y de Diseño**
> Actividad No. 11 — Desarrollo y publicación de un CRUD utilizando React JS
> Asignatura: Programación Web · Grupo 8SA · Módulo 4 (Programación del lado del servidor)
>
> **Rol de este documento:** Es la **fuente de verdad** (source of truth) del proyecto.
> El diseño y la arquitectura están definidos aquí. La implementación ("el trabajo pesado")
> la realiza **Antigravity IDE (Gemini)** siguiendo este documento al pie de la letra.
> Si algo no está en este SPEC, se decide a favor de la solución más simple y se documenta.

---

## 1. Contexto y referencia

Se desarrolla una **Single Page Application (SPA)** en React que implementa un **CRUD**
(Create, Read, Update, Delete — en español ABM: Alta, Baja, Modificación) para administrar
un catálogo de **libros**.

- **Tutorial base / referencia conceptual:**
  https://www.freecodecamp.org/espanol/news/tutorial-de-una-aplicacion-react-abm-como-construir-una-aplicacion-de-gestion-de-libros-en-react-desde-cero/
- Se respeta la idea del tutorial (gestión de libros con tabla + formularios de alta y edición),
  pero se **moderniza el stack** (Vite en lugar de Create React App) y se añade **persistencia
  en `localStorage`** para que el CRUD sobreviva a recargas sin necesidad de backend.

---

## 2. Objetivos

| # | Objetivo | Medible por |
|---|----------|-------------|
| O1 | CRUD funcional de libros (crear, listar, editar, eliminar). | Las 4 operaciones funcionan en el navegador. |
| O2 | Persistencia local de los datos. | Los datos sobreviven a recargar la página (F5). |
| O3 | Interfaz limpia, usable y responsiva. | Se ve y opera bien en escritorio y móvil. |
| O4 | Ejecución correcta en local. | `npm run dev` levanta la app sin errores. |
| O5 | Publicación en hosting público. | Existe una URL accesible públicamente. |
| O6 | Reporte del proceso en PDF. | PDF entregable con portada y evidencias. |

---

## 3. Alcance

**Dentro de alcance (In scope)**
- CRUD completo de la entidad `Libro`.
- Validación de formularios.
- Búsqueda/filtrado en el listado.
- Persistencia con `localStorage` + datos semilla iniciales.
- Diseño responsivo y accesible básico.
- Despliegue en hosting estático.

**Fuera de alcance (Out of scope)**
- Backend / base de datos remota / API REST propia.
- Autenticación de usuarios / login.
- Paginación del lado del servidor.
- Tests automatizados (opcional, ver §17).

---

## 4. Stack tecnológico

| Capa | Tecnología | Justificación |
|------|------------|---------------|
| Framework | **React 18** (componentes funcionales + Hooks) | Requerido por la actividad. |
| Build tool | **Vite** | Rápido, moderno, build estático ideal para hosting. CRA está deprecado. |
| Lenguaje | **JavaScript (ES2022+)** | Fiel al tutorial; menor fricción para el alcance académico. |
| Estilos | **CSS plano + CSS Variables** (un archivo por componente o `index.css`) | Sin dependencias extra; control total del diseño. |
| Estado | **Hooks nativos** (`useState`, `useEffect`) + Hook personalizado `useLocalStorage` | Suficiente para el alcance; sin Redux. |
| IDs | `crypto.randomUUID()` (nativo del navegador) | Sin librerías externas. |
| Persistencia | **`localStorage`** del navegador | Permite CRUD persistente sin backend en hosting estático. |
| Gestor de paquetes | **npm** | Estándar. |
| Hosting | **Vercel** (recomendado) · alternativas: Netlify, GitHub Pages | Despliegue gratuito y trivial de apps Vite. |

> **Restricción:** mantener el árbol de dependencias mínimo. No agregar librerías de UI
> (Bootstrap, MUI, etc.) salvo que se indique en §17 como mejora opcional.

---

## 5. Arquitectura

Arquitectura **client-side**, SPA de un solo flujo. El estado de la lista de libros vive en
el componente raíz `App` y se baja por props (state lifting). La persistencia se encapsula
en un hook personalizado.

```
┌─────────────────────────────────────────────────────────┐
│                         App                               │
│  (estado: libros[], libroEnEdicion, término de búsqueda)  │
│  usa  useLocalStorage("libros", seed)                     │
└───────────┬──────────────────────────────┬───────────────┘
            │ props/callbacks               │ props/callbacks
   ┌────────▼────────┐            ┌──────────▼───────────┐
   │     Header      │            │      BookForm        │
   │  (título/marca) │            │  (alta y edición,    │
   └─────────────────┘            │   modo dual)         │
                                  └──────────────────────┘
   ┌─────────────────┐            ┌──────────────────────┐
   │   SearchBar     │            │      BookList         │
   │ (filtra lista)  │            │  (tabla de libros)    │
   └─────────────────┘            │   └─ BookRow (x N)    │
                                  │   └─ EmptyState       │
                                  └──────────────────────┘
```

**Flujo de datos (unidireccional):**
1. `App` mantiene `libros` y lo persiste vía `useLocalStorage`.
2. `BookForm` emite `onAgregar(libro)` o `onActualizar(libro)`.
3. `BookList`/`BookRow` emiten `onEditar(id)` y `onEliminar(id)`.
4. `SearchBar` emite `onBuscar(texto)`; `App` filtra antes de pasar a `BookList`.

---

## 6. Modelo de datos

Entidad **`Libro`**:

```js
/**
 * @typedef {Object} Libro
 * @property {string}  id      - UUID generado con crypto.randomUUID()
 * @property {string}  titulo  - Requerido, 1–120 caracteres
 * @property {string}  autor   - Requerido, 1–80 caracteres
 * @property {string}  genero  - Opcional, valor de la lista GENEROS
 * @property {number}  anio    - Opcional, año de publicación (1450–año actual)
 * @property {boolean} leido   - Estado de lectura (default: false)
 */
```

**Catálogo de géneros (constante `GENEROS`):**
`["Novela", "Cuento", "Poesía", "Ensayo", "Ciencia ficción", "Técnico", "Historia", "Otro"]`

**Datos semilla (`seed`) — se cargan solo si `localStorage` está vacío:**

```js
[
  { titulo: "Cien años de soledad", autor: "Gabriel García Márquez", genero: "Novela", anio: 1967, leido: true },
  { titulo: "El Aleph",            autor: "Jorge Luis Borges",        genero: "Cuento", anio: 1949, leido: false },
  { titulo: "Rayuela",             autor: "Julio Cortázar",           genero: "Novela", anio: 1963, leido: false }
]
// nota: el id se genera al inicializar.
```

---

## 7. Estructura de carpetas

```
ActividadNo11.../
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
├── SPEC.md                 ← este documento
└── src/
    ├── main.jsx            # punto de entrada React
    ├── App.jsx             # componente raíz + estado global
    ├── index.css           # estilos globales + variables CSS
    ├── data/
    │   └── seed.js         # datos semilla + constante GENEROS
    ├── hooks/
    │   └── useLocalStorage.js
    └── components/
        ├── Header.jsx
        ├── SearchBar.jsx
        ├── BookForm.jsx
        ├── BookList.jsx
        ├── BookRow.jsx
        └── EmptyState.jsx
```

---

## 8. Especificación de componentes

> Componentes funcionales con Hooks. Props tipadas vía JSDoc/comentarios.

### 8.1 `App.jsx`
- **Estado:** `libros` (via `useLocalStorage`), `libroEnEdicion` (objeto|null), `busqueda` (string).
- **Funciones:**
  - `agregarLibro(libro)` → asigna `id` con `crypto.randomUUID()` y antepone a la lista.
  - `actualizarLibro(libro)` → reemplaza por `id`; limpia `libroEnEdicion`.
  - `eliminarLibro(id)` → pide confirmación (`window.confirm`) y filtra.
  - `iniciarEdicion(id)` → setea `libroEnEdicion`; hace scroll al formulario.
  - `cancelarEdicion()` → `libroEnEdicion = null`.
  - `librosFiltrados` → memo/derivado que filtra por `titulo` o `autor` (case-insensitive).
- **Render:** `Header` → `BookForm` → `SearchBar` → `BookList`.

### 8.2 `Header.jsx`
- Presentacional. Muestra el nombre de la app (p. ej. **"📚 Mi Biblioteca"**) y un subtítulo.
- Sin estado.

### 8.3 `SearchBar.jsx`
- Input controlado de búsqueda + botón limpiar.
- **Props:** `valor`, `onBuscar(texto)`.

### 8.4 `BookForm.jsx` (modo dual: alta / edición)
- **Props:** `libroEnEdicion`, `onAgregar`, `onActualizar`, `onCancelar`.
- Campos: `titulo` (text), `autor` (text), `genero` (select desde `GENEROS`), `anio` (number),
  `leido` (checkbox).
- Si `libroEnEdicion` cambia → `useEffect` rellena el formulario; si es `null` → lo vacía.
- Botón principal cambia de texto: **"Agregar libro"** ↔ **"Guardar cambios"**.
- En modo edición muestra botón **"Cancelar"**.
- Valida antes de emitir (ver §9). Tras alta exitosa, limpia el formulario.

### 8.5 `BookList.jsx`
- **Props:** `libros`, `onEditar`, `onEliminar`.
- Renderiza una `<table>` con encabezados: Título · Autor · Género · Año · Leído · Acciones.
- Si `libros.length === 0` → renderiza `EmptyState`.
- Mapea cada libro a un `BookRow`.

### 8.6 `BookRow.jsx`
- **Props:** `libro`, `onEditar`, `onEliminar`.
- Muestra los datos; `leido` como badge ("Leído" / "Pendiente").
- Botones **Editar** (✏️) y **Eliminar** (🗑️).

### 8.7 `EmptyState.jsx`
- Mensaje amigable cuando no hay libros o la búsqueda no arroja resultados
  ("No hay libros para mostrar. Agrega el primero 👆").

---

## 9. Funcionalidades y reglas (User Stories)

| ID | Como usuario quiero… | Criterio de aceptación |
|----|----------------------|------------------------|
| US1 | **Crear** un libro | Al enviar el formulario válido, el libro aparece en la tabla y se persiste. |
| US2 | **Ver** la lista de libros | La tabla muestra todos los libros guardados al cargar la app. |
| US3 | **Editar** un libro | Al pulsar Editar, el formulario se rellena; al guardar, la fila se actualiza. |
| US4 | **Eliminar** un libro | Pide confirmación; al aceptar, la fila desaparece y se persiste. |
| US5 | **Buscar** libros | Filtra en vivo por título o autor (sin distinguir mayúsculas/acentos básico). |
| US6 | **Persistencia** | Tras recargar (F5), los cambios siguen presentes. |

**Validaciones (`BookForm`):**
- `titulo`: requerido, no vacío tras `trim()`, máx. 120.
- `autor`: requerido, no vacío tras `trim()`, máx. 80.
- `anio`: opcional; si se ingresa, entero entre 1450 y el año actual.
- Mostrar mensajes de error claros bajo cada campo y **no** enviar si hay errores.

**Manejo de errores:**
- `localStorage` envuelto en `try/catch` (modo incógnito / cuota llena) → fallback a estado en memoria.

---

## 10. Diseño UI/UX

**Layout:** una sola columna centrada, ancho máx. ~960px, con tarjetas (cards) para el
formulario y la tabla. Cabecera fija arriba.

**Paleta (CSS variables en `:root`):**
```css
--color-bg:        #f7f8fa;
--color-surface:   #ffffff;
--color-primary:   #2563eb;  /* azul acción */
--color-primary-d: #1d4ed8;
--color-danger:    #dc2626;  /* eliminar */
--color-text:      #1f2937;
--color-muted:     #6b7280;
--color-border:    #e5e7eb;
--radius:          10px;
--shadow:          0 1px 3px rgba(0,0,0,.1);
```

**Tipografía:** stack del sistema (`system-ui, -apple-system, Segoe UI, Roboto, sans-serif`).

**Responsivo:**
- ≥ 768px: tabla completa.
- < 768px: la tabla se desplaza horizontalmente (`overflow-x:auto`) o se apilan campos del form.

**Accesibilidad (mínimos):**
- `<label>` asociado a cada input (`htmlFor`/`id`).
- Botones con texto o `aria-label`.
- Contraste de color suficiente; foco visible.

---

## 11. Persistencia — Hook `useLocalStorage`

```js
// src/hooks/useLocalStorage.js  (firma esperada)
function useLocalStorage(clave, valorInicial) {
  // lee de localStorage (parse JSON) o usa valorInicial si no existe / hay error
  // devuelve [valor, setValor]; setValor escribe en localStorage vía useEffect
  // todo envuelto en try/catch
}
```
- Clave de almacenamiento: **`"libros"`**.
- Si la clave no existe, se inicializa con `seed` (con ids generados).

---

## 12. Plan de despliegue (Hosting)

**Opción recomendada — Vercel:**
1. Subir el proyecto a un repositorio en GitHub.
2. En vercel.com → "Add New Project" → importar el repo.
3. Framework preset: **Vite** (autodetectado). Build: `npm run build`. Output: `dist`.
4. Deploy → se obtiene URL pública `https://<proyecto>.vercel.app`.

**Alternativas:**
- **Netlify:** arrastrar la carpeta `dist/` o conectar el repo (build `npm run build`, publish `dist`).
- **GitHub Pages:** requiere `base: "/<repo>/"` en `vite.config.js` y workflow o `gh-pages`.

**Criterio de éxito de despliegue:** la URL pública carga la app, el CRUD funciona y los datos
persisten en `localStorage` del visitante.

---

## 13. Comandos (referencia para la implementación)

```bash
# 1. Crear el proyecto (Vite + React, JavaScript) en la carpeta actual
npm create vite@latest . -- --template react

# 2. Instalar dependencias
npm install

# 3. Desarrollo local (O4)
npm run dev          # abre http://localhost:5173

# 4. Build de producción
npm run build        # genera /dist

# 5. Previsualizar el build
npm run preview
```

---

## 14. Criterios de aceptación (checklist final)

- [ ] `npm run dev` levanta la app sin errores ni warnings críticos en consola.
- [ ] Se puede **crear** un libro con validación.
- [ ] Se **listan** los libros en una tabla.
- [ ] Se puede **editar** un libro (formulario se rellena y actualiza).
- [ ] Se puede **eliminar** un libro con confirmación.
- [ ] La **búsqueda** filtra por título/autor.
- [ ] Los datos **persisten** tras recargar (F5).
- [ ] La interfaz es **responsiva** (se prueba en móvil/ventana angosta).
- [ ] `npm run build` genera `/dist` sin errores.
- [ ] La app está **publicada** en una URL pública y funciona.
- [ ] Existe `README.md` con instrucciones de instalación, ejecución y la URL desplegada.

---

## 15. Plan de trabajo por fases (para Antigravity IDE / Gemini)

> Ejecutar en orden. Al final de cada fase, verificar contra los criterios indicados.

1. **Andamiaje:** crear proyecto Vite React en la carpeta, limpiar boilerplate (borrar
   `App.css` demo, logos, contenido de ejemplo). Configurar `index.css` con variables (§10).
2. **Modelo y datos:** crear `src/data/seed.js` (constante `GENEROS` + `seed`).
3. **Persistencia:** implementar `src/hooks/useLocalStorage.js` (§11).
4. **Estructura base:** `App.jsx` con estado y funciones (§8.1) renderizando componentes vacíos.
5. **Componentes presentacionales:** `Header`, `EmptyState`.
6. **Listado:** `BookList` + `BookRow` con la tabla (§8.5–8.6).
7. **Formulario:** `BookForm` modo dual con validaciones (§8.4, §9).
8. **Búsqueda:** `SearchBar` + filtrado en `App`.
9. **Estilos:** pulir UI/UX, responsivo y accesibilidad (§10).
10. **Verificación local:** recorrer el checklist §14 (operaciones + F5).
11. **Build + Deploy:** `npm run build`, publicar en hosting (§12), confirmar URL.
12. **README.md:** documentar instalación, scripts, decisiones y URL pública.

---

## 16. Entregables

| Entregable | Descripción |
|------------|-------------|
| Código fuente | Proyecto React completo (este repositorio). |
| App publicada | URL pública funcional (Vercel/Netlify/GH Pages). |
| `README.md` | Instrucciones + URL desplegada. |
| **Reporte PDF** | Documento del proceso (ver formato de entrega abajo). |

**Formato de entrega del reporte (según la actividad):**
- Archivo **PDF**, entrega **individual**, valor **40%**.
- **Portada** con logotipos institucionales, datos del alumno, grupo (8SA), tema y nombre de
  la actividad.
- **Nomenclatura del archivo:** `Actividad No. 11_Nombre_Apellido1_Apellido2.pdf`.
- Contenido sugerido del reporte: introducción, objetivo, herramientas usadas, capturas del
  desarrollo, capturas del CRUD funcionando, proceso de despliegue, URL pública y conclusiones.

---

## 17. Mejoras opcionales (Stretch goals)

- Confirmación de borrado con modal propio (en vez de `window.confirm`).
- Ordenar la tabla por columnas (título/autor/año).
- Contador de libros y filtro "Solo leídos / pendientes".
- Tema claro/oscuro con CSS variables.
- Migrar a TypeScript.
- Pruebas con Vitest + React Testing Library.
- Reemplazar `localStorage` por una API real (json-server o Supabase) si se desea persistencia compartida.

---

## 18. Notas para Antigravity IDE (Gemini)

- **Este SPEC manda.** Respetar nombres de archivos, componentes, props y la entidad `Libro`.
- Componentes **funcionales** y **Hooks**; nada de componentes de clase.
- **Sin dependencias extra** salvo lo listado en §4 (o §17 si se pide explícitamente).
- Código en **español** (variables, comentarios, textos de UI).
- Mantener componentes pequeños y de responsabilidad única.
- Cada cambio debe dejar la app en estado ejecutable (`npm run dev` sin romper).
- Al terminar, generar el `README.md` (§15.12) y dejar listo el comando de build.
