<script>
  import Nav from "$lib/components/Nav.svelte";
</script>

<div class="app-container">
  <Nav />
  <main>
    <slot />
  </main>
</div>

<style>
  .app-container {
    padding: 20px;
  }
  main {
    margin-top: 20px;
  }
</style>