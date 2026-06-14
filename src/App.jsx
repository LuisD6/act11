import React, { useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import { SEED_BOOKS } from './data/seed';
import Header from './components/Header';
import BookForm from './components/BookForm';
import SearchBar from './components/SearchBar';
import BookList from './components/BookList';

/**
 * Componente principal de la aplicación.
 * Administra el estado global de la biblioteca de libros.
 */
export default function App() {
  // Estado de libros con persistencia en localStorage e inicializado con datos semilla
  const [libros, setLibros] = useLocalStorage('libros', SEED_BOOKS);
  
  // Estado para el libro seleccionado en modo edición
  const [libroEnEdicion, setLibroEnEdicion] = useState(null);
  
  // Estado para el término de búsqueda activa
  const [busqueda, setBusqueda] = useState('');

  // 1. Agregar un nuevo libro
  const agregarLibro = (nuevoLibro) => {
    const libroConId = {
      ...nuevoLibro,
      id: crypto.randomUUID()
    };
    // Anteponemos el nuevo libro al listado para que sea visible al instante
    setLibros((prevLibros) => [libroConId, ...prevLibros]);
  };

  // 2. Actualizar un libro existente
  const actualizarLibro = (libroEditado) => {
    setLibros((prevLibros) =>
      prevLibros.map((libro) => (libro.id === libroEditado.id ? libroEditado : libro))
    );
    setLibroEnEdicion(null); // Salir del modo edición
  };

  // 3. Eliminar un libro
  const eliminarLibro = (id) => {
    const libro = libros.find((l) => l.id === id);
    if (!libro) return;

    const confirmado = window.confirm(`¿Estás seguro de que deseas eliminar el libro "${libro.titulo}"?`);
    if (confirmado) {
      setLibros((prevLibros) => prevLibros.filter((l) => l.id !== id));
      
      // Si eliminamos el libro que se estaba editando, cancelamos la edición
      if (libroEnEdicion && libroEnEdicion.id === id) {
        setLibroEnEdicion(null);
      }
    }
  };

  // 4. Iniciar edición de un libro
  const iniciarEdicion = (id) => {
    const libro = libros.find((l) => l.id === id);
    if (libro) {
      setLibroEnEdicion(libro);
      
      // Desplazar la pantalla suavemente al formulario
      const formElement = document.getElementById('book-form-container');
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  // 5. Cancelar edición
  const cancelarEdicion = () => {
    setLibroEnEdicion(null);
  };

  // Normalizador de texto para búsquedas (ignora mayúsculas, minúsculas y acentos básicos)
  const normalizarTexto = (texto) => {
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  };

  // Filtrado de libros derivados del estado
  const librosFiltrados = libros.filter((libro) => {
    const busquedaNorm = normalizarTexto(busqueda);
    const tituloNorm = normalizarTexto(libro.titulo);
    const autorNorm = normalizarTexto(libro.autor);
    
    return tituloNorm.includes(busquedaNorm) || autorNorm.includes(busquedaNorm);
  });

  return (
    <div className="app-container">
      {/* Encabezado */}
      <Header />

      {/* Contenedor del Formulario */}
      <div id="book-form-container">
        <BookForm
          libroEnEdicion={libroEnEdicion}
          onAgregar={agregarLibro}
          onActualizar={actualizarLibro}
          onCancelar={cancelarEdicion}
        />
      </div>

      {/* Barra de Búsqueda */}
      <SearchBar 
        valor={busqueda} 
        onBuscar={setBusqueda} 
      />

      {/* Listado de Libros */}
      <BookList
        libros={librosFiltrados}
        esBusquedaActiva={busqueda !== ''}
        onEditar={iniciarEdicion}
        onEliminar={eliminarLibro}
      />
    </div>
  );
}
