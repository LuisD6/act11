import React from 'react';
import BookRow from './BookRow';
import EmptyState from './EmptyState';

/**
 * Componente que renderiza la tabla de libros o un estado vacío.
 * 
 * @param {Object} props
 * @param {Object[]} props.libros - Lista de libros filtrada para mostrar.
 * @param {boolean} props.esBusquedaActiva - Indica si la lista vacía se debe a una búsqueda activa.
 * @param {Function} props.onEditar - Handler para editar un libro.
 * @param {Function} props.onEliminar - Handler para eliminar un libro.
 */
export default function BookList({ libros, esBusquedaActiva, onEditar, onEliminar }) {
  if (libros.length === 0) {
    return <EmptyState esBusqueda={esBusquedaActiva} />;
  }

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Título</th>
            <th>Autor</th>
            <th>Género</th>
            <th>Año</th>
            <th>Estado</th>
            <th style={{ textAlign: 'right', paddingRight: '2rem' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {libros.map((libro) => (
            <BookRow 
              key={libro.id} 
              libro={libro} 
              onEditar={onEditar} 
              onEliminar={onEliminar} 
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
