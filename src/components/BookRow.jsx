import React from 'react';

/**
 * Componente que representa una fila individual dentro de la tabla de libros.
 * 
 * @param {Object} props
 * @param {Object} props.libro - Objeto del libro a mostrar.
 * @param {string} props.libro.id - ID único del libro.
 * @param {string} props.libro.titulo - Título del libro.
 * @param {string} props.libro.autor - Autor del libro.
 * @param {string} [props.libro.genero] - Género literario.
 * @param {number} [props.libro.anio] - Año de publicación.
 * @param {boolean} props.libro.leido - Estado de lectura.
 * @param {Function} props.onEditar - Callback para iniciar edición (recibe id).
 * @param {Function} props.onEliminar - Callback para eliminar libro (recibe id).
 */
export default function BookRow({ libro, onEditar, onEliminar }) {
  const { id, titulo, autor, genero, anio, leido } = libro;

  return (
    <tr className="animate-fade-in">
      <td data-label="Título" style={{ fontWeight: '500' }}>{titulo}</td>
      <td data-label="Autor">{autor}</td>
      <td data-label="Género">{genero || <span style={{ color: 'var(--color-muted)', fontStyle: 'italic' }}>No especificado</span>}</td>
      <td data-label="Año">{anio || <span style={{ color: 'var(--color-muted)', fontStyle: 'italic' }}>-</span>}</td>
      <td data-label="Estado">
        <span className={`badge ${leido ? 'badge-success' : 'badge-warning'}`}>
          {leido ? 'Leído' : 'Pendiente'}
        </span>
      </td>
      <td className="actions-cell">
        <button 
          className="btn btn-edit" 
          onClick={() => onEditar(id)}
          title="Editar libro"
          aria-label={`Editar libro ${titulo}`}
        >
          ✏️ <span className="btn-text-desktop">Editar</span>
        </button>
        <button 
          className="btn btn-danger" 
          onClick={() => onEliminar(id)}
          title="Eliminar libro"
          aria-label={`Eliminar libro ${titulo}`}
        >
          🗑️ <span className="btn-text-desktop">Eliminar</span>
        </button>
      </td>
    </tr>
  );
}
