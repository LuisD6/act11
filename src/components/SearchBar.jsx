import React from 'react';

/**
 * Componente que representa la barra de búsqueda en la cabecera del listado.
 * 
 * @param {Object} props
 * @param {string} props.valor - Valor actual del término de búsqueda.
 * @param {Function} props.onBuscar - Callback disparado al cambiar el texto de búsqueda.
 */
export default function SearchBar({ valor, onBuscar }) {
  const handleChange = (e) => {
    onBuscar(e.target.value);
  };

  const handleClear = () => {
    onBuscar('');
  };

  return (
    <div className="search-container">
      <div className="search-input-wrapper">
        <label htmlFor="search-books" className="sr-only" style={{ display: 'none' }}>
          Buscar libros
        </label>
        <input
          type="text"
          id="search-books"
          value={valor}
          onChange={handleChange}
          placeholder="🔍 Buscar libros por título o autor..."
          className="input-control"
          aria-label="Buscar libros por título o autor"
        />
      </div>
      {valor && (
        <button
          type="button"
          onClick={handleClear}
          className="btn btn-secondary btn-clear animate-fade-in"
          title="Limpiar búsqueda"
        >
          Limpiar
        </button>
      )}
    </div>
  );
}
