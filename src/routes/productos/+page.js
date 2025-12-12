
import { productos } from "$lib/data/productos";

/** @type {import('./$types').PageLoad} */
export function load() {
  //retorna los datos para que esten disponibles en el componente page svelte
  return {
    productos: productos,
  };
}