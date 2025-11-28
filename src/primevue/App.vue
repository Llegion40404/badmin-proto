<script setup lang="ts">
import Button from "primevue/button";
import Card from "primevue/card";
import InputText from "primevue/inputtext";
import { ref } from "vue";

const text = ref("");
</script>

<template>
  <div class="p-4">
    <div class="header">
      <a href="/" class="back-link">← Back to Home</a>
      <h1>PrimeVue Playground</h1>
    </div>

    <Card class="my-card">
      <template #title>Simple Card</template>
      <template #content>
        <p>This is a PrimeVue environment.</p>
        <div class="flex-gap">
          <InputText v-model="text" placeholder="Type something..." />
          <Button label="Click Me" icon="pi pi-check" />
        </div>
        <p class="mt-2">You typed: {{ text }}</p>
      </template>
    </Card>
  </div>
</template>

<style>
body {
  font-family: var(--font-family);
  margin: 0;
  padding: 0;
  background-color: var(--surface-ground);
  color: var(--text-color);
}

.p-4 {
  padding: 2rem;
}

.header {
  margin-bottom: 2rem;
  border-bottom: 1px solid var(--surface-border);
  padding-bottom: 1rem;
}

.back-link {
  text-decoration: none;
  color: var(--primary-color);
  font-weight: bold;
}

.my-card {
  max-width: 600px;
  margin: 0 auto;
}

.flex-gap {
  display: flex;
  gap: 1rem;
  align-items: center;
  margin-top: 1rem;
}

.mt-2 {
  margin-top: 1rem;
}
</style>
