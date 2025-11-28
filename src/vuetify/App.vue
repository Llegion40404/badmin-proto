<script setup lang="ts">
import { ref } from "vue";

const text = ref("");
</script>

<template>
  <v-app>
    <v-container>
      <div class="header mb-4">
        <a href="/" class="back-link">← Back to Home</a>
        <h1>Vuetify Playground</h1>
      </div>

      <v-card class="mx-auto" max-width="600">
        <v-card-title>Simple Card</v-card-title>
        <v-card-text>
          <p class="mb-4">This is a Vuetify environment.</p>
          <v-text-field v-model="text" label="Type something..." variant="outlined"></v-text-field>
          <v-btn color="primary" prepend-icon="mdi-check"> Click Me </v-btn>
          <p class="mt-4">You typed: {{ text }}</p>
        </v-card-text>
      </v-card>
    </v-container>
  </v-app>
</template>

<style scoped>
.header {
  border-bottom: 1px solid #eee;
  padding-bottom: 1rem;
}

.back-link {
  text-decoration: none;
  color: #1867c0;
  font-weight: bold;
}
</style>
