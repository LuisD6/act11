# CRUD de Gestión de Libros — React JS + Vite

Este proyecto es una **Single Page Application (SPA)** reactiva y responsiva desarrollada en **React 18** y estructurada mediante **Vite**. Implementa un flujo completo de operaciones CRUD (Crear, Leer, Actualizar y Eliminar) para administrar un catálogo personal de libros.

Desarrollado para la **Actividad No. 11** de la asignatura **Programación Web** (Grupo 8SA), correspondiente al Módulo 4 (Programación del lado del servidor).

---

## 🚀 Características Principales

- **CRUD Completo de Libros:**
  - **Crear (Alta):** Formulario interactivo para registrar un libro (título, autor, género, año de publicación opcional y estado de lectura).
  - **Leer (Listado):** Tabla adaptativa con badge de estado ("Leído" en verde / "Pendiente" en amarillo).
  - **Actualizar (Edición):** Formulario dual que se autocompleta al pulsar "Editar" y permite actualizar el registro.
  - **Eliminar (Baja):** Confirmación interactiva antes de eliminar.
- **Persistencia en Local (F5 proof):** Integración con la API de `localStorage` mediante un Hook personalizado (`useLocalStorage`) con control de errores (`try/catch`).
- **Datos Semilla (Seed):** Inicialización automática del catálogo si el espacio local está vacío.
- **Búsqueda Avanzada en Vivo:** Filtrado instantáneo por título o autor, insensible a mayúsculas, minúsculas y acentos básicos.
- **Diseño Premium y Responsivo:**
  - Estilos CSS puros con variables globales (`:root`).
  - Animaciones de aparición suave (`@keyframes fadeIn`).
  - La tabla de datos se transforma automáticamente a un formato de tarjetas de lectura cómoda en pantallas móviles (<768px).

---

## 🛠️ Stack Tecnológico

- **Frontend Core:** React 18 (Componentes funcionales + Hooks).
- **Herramienta de Construcción:** Vite (Bundler moderno y ultrarrápido).
- **Estilos:** CSS Plano + CSS Variables (diseño a la medida sin dependencias externas).
- **ID Generation:** `crypto.randomUUID()` nativo del navegador.
- **Persistencia:** `localStorage` (sin backend / base de datos remota).

---

## 📁 Estructura del Proyecto

```text
ActividadNo11DesarrolloypublicacióndeunCRUDutilizandoReactJS/
├── index.html              # Punto de entrada HTML con meta-etiquetas SEO
├── package.json            # Script de ejecución y dependencias
├── vite.config.js          # Configuración de Vite
├── README.md               # Este archivo de documentación
├── SPEC.md                 # Especificaciones técnicas y del negocio
└── src/
    ├── main.jsx            # Entrada de montaje de React
    ├── App.jsx             # Componente raíz y control de estado de libros
    ├── index.css           # Estilos generales y variables CSS
    ├── data/
    │   └── seed.js         # Datos de semilla iniciales y géneros constantes
    ├── hooks/
    │   └── useLocalStorage.js # Sincronizador de estados con localStorage
    └── components/
        ├── Header.jsx      # Cabecera presentacional
        ├── SearchBar.jsx   # Entrada de búsqueda y filtros
        ├── BookForm.jsx    # Formulario dual (crear/editar) y validación
        ├── BookList.jsx    # Renderizado condicional de tabla o estado vacío
        ├── BookRow.jsx     # Fila de datos con badges y botones de acción
        └── EmptyState.jsx  # Indicador de lista vacía o sin coincidencias
```

---

## 🔧 Instalación y Ejecución Local

Sigue estos pasos para desplegar el proyecto en tu entorno de desarrollo:

### 1. Prerrequisitos
Tener instalado [Node.js](https://nodejs.org/) (versión 18 o superior recomendada).

### 2. Instalar Dependencias
En la carpeta raíz del proyecto, ejecuta:
```bash
npm install
```

### 3. Iniciar Servidor de Desarrollo
Levanta el servidor local con:
```bash
npm run dev
```
La aplicación estará disponible en la dirección local que indique la consola (generalmente `http://localhost:5173`).

### 4. Compilar para Producción
Genera la carpeta optimizada de distribución (`/dist`) lista para hosting:
```bash
npm run build
```

---

## 🌐 Enlace de Despliegue Público

La aplicación ha sido configurada y está lista para ser desplegada en plataformas de hosting estático (como Vercel, Netlify o GitHub Pages).

- **URL Pública del CRUD:** [https://act11-dun.vercel.app](https://act11-dun.vercel.app)
