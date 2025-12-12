import { error } from "@sveltejs/kit";
import { productos } from "$lib/data/productos";

/** @type {import('./$types').PageLoad} */
export function load({ params }) {
  //tiene el id de la url
  const id = parseInt(params.id);

  //busca el producto por id
  const producto = productos.find((p) => p.id === id);

  //por si hay error
  if (!producto) {
    //si no se encuentra el producto error
    throw error(404, "Producto no encontrado");
  }

  //Si se encuentra
  return {
    producto: producto,
  };
}