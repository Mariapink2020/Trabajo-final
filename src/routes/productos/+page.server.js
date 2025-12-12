import { productos } from "$lib/data/productos";
import { fail } from "@sveltejs/kit"; //para manejar errores

export const actions = {
  //accion para crear un nuevo producto
  create: async ({ request }) => {
    const data = await request.formData();

    // obtener los valores
    const nombre = data.get("nombre");
    const precioValue = data.get("precio");
    const stockValue = data.get("stock");
    const descripcionValue = data.get("descripcion");

    //Validacion y verificacion de existencia
    if (!nombre || !precioValue || !stockValue) {
      return fail(400, { message: "faltan campos requeridos" });
    }

    //conversion / asignacion
    const precio = parseInt(precioValue.toString());
    const stock = parseInt(stockValue.toString());

    // La descripcion puede ser opcional
    const descripcion = descripcionValue ? descripcionValue.toString() : '';

    // Logica para generar el id
    const nuevoId = productos.length
      ? Math.max(...productos.map((p) => p.id)) + 1
      : 1;

    productos.push({
      id: nuevoId,
      nombre: nombre.toString(), // convertimos nombre a string
      precio,
      stock,
      descripcion,
    });

    return { success: true }; //retorna una respuesta
  },
};