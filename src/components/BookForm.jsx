import React, { useState, useEffect } from 'react';
import { GENEROS } from '../data/seed';

/**
 * Componente de formulario dual (Alta y Edición) para la gestión de un libro.
 * 
 * @param {Object} props
 * @param {Object|null} props.libroEnEdicion - Objeto del libro a editar, o null si es modo alta.
 * @param {Function} props.onAgregar - Callback para agregar libro (recibe objeto libro sin id).
 * @param {Function} props.onActualizar - Callback para actualizar libro (recibe objeto libro con id).
 * @param {Function} props.onCancelar - Callback para cancelar la edición actual.
 */
export default function BookForm({ libroEnEdicion, onAgregar, onActualizar, onCancelar }) {
  // Estado inicial del formulario
  const estadoInicial = {
    titulo: '',
    autor: '',
    genero: GENEROS[0], // Género por defecto
    anio: '',
    leido: false
  };

  const [formData, setFormData] = useState(estadoInicial);
  const [errores, setErrores] = useState({});

  // Sincronizar el formulario con el libro seleccionado para editar
  useEffect(() => {
    if (libroEnEdicion) {
      setFormData({
        titulo: libroEnEdicion.titulo,
        autor: libroEnEdicion.autor,
        genero: libroEnEdicion.genero || GENEROS[0],
        anio: libroEnEdicion.anio || '',
        leido: libroEnEdicion.leido || false
      });
      setErrores({}); // Limpiar errores previos al entrar en edición
    } else {
      setFormData(estadoInicial);
      setErrores({});
    }
  }, [libroEnEdicion]);

  // Manejador de cambios en inputs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Limpiar error del campo al escribir
    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Validación de campos
  const validarFormulario = () => {
    const nuevosErrores = {};
    const anioActual = new Date().getFullYear();

    // Validar título
    if (!formData.titulo || formData.titulo.trim() === '') {
      nuevosErrores.titulo = 'El título es obligatorio.';
    } else if (formData.titulo.length > 120) {
      nuevosErrores.titulo = 'El título no puede superar los 120 caracteres.';
    }

    // Validar autor
    if (!formData.autor || formData.autor.trim() === '') {
      nuevosErrores.autor = 'El autor es obligatorio.';
    } else if (formData.autor.length > 80) {
      nuevosErrores.autor = 'El autor no puede superar los 80 caracteres.';
    }

    // Validar año (opcional)
    if (formData.anio !== '') {
      const anioNum = Number(formData.anio);
      if (!Number.isInteger(anioNum)) {
        nuevosErrores.anio = 'El año debe ser un número entero.';
      } else if (anioNum < 1450 || anioNum > anioActual) {
        nuevosErrores.anio = `El año debe estar entre 1450 y el año actual (${anioActual}).`;
      }
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  // Manejador de envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validarFormulario()) {
      return;
    }

    // Objeto libro sanitizado
    const libroData = {
      titulo: formData.titulo.trim(),
      autor: formData.autor.trim(),
      genero: formData.genero,
      anio: formData.anio !== '' ? parseInt(formData.anio, 10) : null,
      leido: formData.leido
    };

    if (libroEnEdicion) {
      // Modo edición
      onActualizar({
        ...libroData,
        id: libroEnEdicion.id
      });
    } else {
      // Modo creación
      onAgregar(libroData);
      // Limpiar formulario tras alta exitosa
      setFormData(estadoInicial);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">
        {libroEnEdicion ? '✏️ Editar Libro' : '➕ Agregar Nuevo Libro'}
      </h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          {/* Título */}
          <div className="form-group full-width">
            <label htmlFor="titulo">Título *</label>
            <input
              type="text"
              id="titulo"
              name="titulo"
              value={formData.titulo}
              onChange={handleChange}
              placeholder="Ej. El ingenioso hidalgo Don Quijote de la Mancha"
              className={`input-control ${errores.titulo ? 'input-error' : ''}`}
            />
            {errores.titulo && <span className="error-message">{errores.titulo}</span>}
          </div>

          {/* Autor */}
          <div className="form-group">
            <label htmlFor="autor">Autor *</label>
            <input
              type="text"
              id="autor"
              name="autor"
              value={formData.autor}
              onChange={handleChange}
              placeholder="Ej. Miguel de Cervantes"
              className={`input-control ${errores.autor ? 'input-error' : ''}`}
            />
            {errores.autor && <span className="error-message">{errores.autor}</span>}
          </div>

          {/* Género */}
          <div className="form-group">
            <label htmlFor="genero">Género</label>
            <select
              id="genero"
              name="genero"
              value={formData.genero}
              onChange={handleChange}
              className="input-control"
            >
              {GENEROS.map((gen) => (
                <option key={gen} value={gen}>
                  {gen}
                </option>
              ))}
            </select>
          </div>

          {/* Año de publicación */}
          <div className="form-group">
            <label htmlFor="anio">Año de publicación (Opcional)</label>
            <input
              type="number"
              id="anio"
              name="anio"
              value={formData.anio}
              onChange={handleChange}
              placeholder="Ej. 1605"
              className={`input-control ${errores.anio ? 'input-error' : ''}`}
            />
            {errores.anio && <span className="error-message">{errores.anio}</span>}
          </div>

          {/* Estado de lectura (Checkbox) */}
          <div className="form-group">
            <label className="checkbox-group">
              <input
                type="checkbox"
                name="leido"
                checked={formData.leido}
                onChange={handleChange}
                className="checkbox-control"
              />
              ¿Marcar como ya leído?
            </label>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="btn-group">
          {libroEnEdicion && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelar}
            >
              Cancelar
            </button>
          )}
          <button type="submit" className="btn btn-primary">
            {libroEnEdicion ? '💾 Guardar cambios' : '➕ Agregar libro'}
          </button>
        </div>
      </form>
    </div>
  );
}
