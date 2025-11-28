<script setup lang="ts"></script>

<template>
  <div class="container">
    <h1>Vue Framework Playground</h1>
    <p>Select a framework to test:</p>
    <div class="nav-links">
      <a href="/primevue.html" class="card">
        <h2>PrimeVue</h2>
        <p>Comprehensive UI Component Library</p>
      </a>
      <a href="/naiveui.html" class="card">
        <h2>Naive UI</h2>
        <p>A Vue 3 Component Library</p>
      </a>
      <a href="/vuetify.html" class="card">
        <h2>Vuetify</h2>
        <p>Material Design Framework</p>
      </a>
    </div>
  </div>
</template>

<style scoped>
.container {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
}

.nav-links {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.card {
  display: block;
  padding: 2rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  border-color: #646cff;
}

h2 {
  margin-top: 0;
  color: #646cff;
}
</style>
