import { productos } from "$lib/data/productos";
import { redirect, fail } from "@sveltejs/kit";

export const actions = {
  // accion para eliminar un producto
  delete: async ({ request }) => {
    const data = await request.formData();
    
    //obtener el valar
    const idValue = data.get("id"); 

    //Manejo de errores
    if (!idValue) {
        return fail(400, { message: "id del producto no existe" });
    }
    
    //Convertimos a string y luego a entero
    const idToDelete = parseInt(idValue.toString());

    //logica de eliminacion
    const index = productos.findIndex((p) => p.id === idToDelete);

    if (index !== -1) {
      //Elimina el elemento del arreglo
      productos.splice(index, 1);
    }

    //se redirige al listado maestro
    throw redirect(303, "/productos"); 
  },
};