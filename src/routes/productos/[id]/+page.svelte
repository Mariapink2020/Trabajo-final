<script>
  export let data;
  const { producto } = data;

  import { enhance } from "$app/forms";

  // Si da error
  const handleDeleteEnhance = () => {
    return async ({ result }) => {
      if (result.type === 'redirect') {
      }
    };
  };
</script>

<h1>Detalles de {producto.nombre}</h1>

<p><strong>ID:</strong> {producto.id}</p>
<p><strong>Precio:</strong> ${producto.precio}</p>
<p><strong>Disponible:</strong> {producto.stock} unidades</p>
<p><strong>Descripcion:</strong> {producto.descripcion}</p>

<hr/>

<h3>acciones</h3>
<form method="POST" action="?/delete" use:enhance={handleDeleteEnhance}>
  <input type="hidden" name="id" value={producto.id} />
  
  <button type="submit" 
          on:click={() => confirm('quieres eliminar este producto?')}
          style="background-color: red; color: white; border: none; padding: 10px; cursor: pointer;">
    Eliminar Producto
  </button>
</form>

<a href="/productos">volver al listado</a>