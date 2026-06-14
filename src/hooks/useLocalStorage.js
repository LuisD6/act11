import { useState, useEffect } from 'react';

/**
 * Hook personalizado para sincronizar el estado de React con localStorage.
 * Envuelto en bloques try/catch para manejar navegación privada o almacenamiento lleno.
 *
 * @param {string} clave - La clave de almacenamiento en localStorage.
 * @param {any} valorInicial - El valor por defecto si no existe la clave.
 * @returns {[any, Function]} Un arreglo con el valor actual y la función para actualizarlo.
 */
export default function useLocalStorage(clave, valorInicial) {
  // Leer del localStorage o usar valorInicial
  const [valor, setValor] = useState(() => {
    try {
      const item = window.localStorage.getItem(clave);
      if (item !== null) {
        return JSON.parse(item);
      }

      // Si es el catálogo de libros y no existe en localStorage, generamos IDs para los datos semilla
      if (clave === 'libros' && Array.isArray(valorInicial)) {
        const seedConIds = valorInicial.map(libro => ({
          ...libro,
          id: crypto.randomUUID()
        }));
        window.localStorage.setItem(clave, JSON.stringify(seedConIds));
        return seedConIds;
      }

      // Guardar el valor inicial por defecto
      window.localStorage.setItem(clave, JSON.stringify(valorInicial));
      return valorInicial;
    } catch (error) {
      console.error(`Error al leer la clave "${clave}" de localStorage:`, error);
      // Fallback: si no podemos leer/escribir (p. ej. modo incógnito), usamos el valor inicial en memoria
      return valorInicial;
    }
  });

  // Guardar en localStorage cada vez que el valor cambie
  useEffect(() => {
    try {
      window.localStorage.setItem(clave, JSON.stringify(valor));
    } catch (error) {
      console.error(`Error al escribir la clave "${clave}" en localStorage:`, error);
    }
  }, [clave, valor]);

  return [valor, setValor];
}
