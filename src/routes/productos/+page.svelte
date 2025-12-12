<script>
  /** @type {import('./$types').PageData} */
  export let data;
  const { productos } = data; //obtn los productos cargados
</script>

<h1>Catalogo de productos</h1>

{#if productos.length === 0}
  <p>No hay productos</p>
{:else}
  <ul>
    {#each productos as producto (producto.id)}
      <li>
        <h2>{producto.nombre}</h2>
        <p>Precio: ${producto.precio}</p>
        <a href={`/productos/${producto.id}`}>detalles</a>
      </li>
    {/each}
  </ul>
{/if}