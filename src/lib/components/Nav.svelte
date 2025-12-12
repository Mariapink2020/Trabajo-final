<script lang="ts">
  import { page } from "$app/stores";

  function isActive(path: string): boolean {
    return $page.url.pathname.startsWith(path);
  }
</script>

<nav>
  <a href="/" class:active={isActive("/")}>Inicio</a>
  <a href="/productos" class:active={isActive("/productos")}>Productos</a>
  </nav>

<style>
  nav a {
    margin-right: 15px;
    text-decoration: none;
    color: #333;
    padding-bottom: 2px;
  }
  nav a.active {
    border-bottom: 2px solid blue;
    font-weight: bold;
    color: blue;
  }
</style>