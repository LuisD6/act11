import React from 'react';

/**
 * Componente presentacional para cuando no hay libros en la lista.
 * 
 * @param {Object} props
 * @param {boolean} props.esBusqueda - Indica si el estado vacío es debido a una búsqueda sin resultados.
 */
export default function EmptyState({ esBusqueda }) {
  return (
    <div className="empty-state animate-fade-in">
      <span className="empty-state-icon">
        {esBusqueda ? '🔍' : '📭'}
      </span>
      <h3 className="empty-state-text">
        {esBusqueda 
          ? 'No se encontraron libros' 
          : 'Tu biblioteca está vacía'}
      </h3>
      <p className="empty-state-sub">
        {esBusqueda 
          ? 'Intenta buscar con otros términos o limpia el filtro.' 
          : '¡Agrega tu primer libro usando el formulario de arriba! 👆'}
      </p>
    </div>
  );
}
