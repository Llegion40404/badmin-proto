<script setup lang="ts">
import { ref } from "vue";
import { NButton, NCard, NInput, NSpace, NConfigProvider, NGlobalStyle } from "naive-ui";

const text = ref("");
</script>

<template>
  <n-config-provider>
    <n-global-style />
    <div class="container">
      <div class="header">
        <a href="/" class="back-link">← Back to Home</a>
        <h1>Naive UI Playground</h1>
      </div>

      <n-card title="Simple Card" style="max-width: 600px; margin: 0 auto">
        <p>This is a Naive UI environment.</p>
        <n-space vertical>
          <n-input v-model:value="text" placeholder="Type something..." />
          <n-button type="primary"> Click Me </n-button>
          <p>You typed: {{ text }}</p>
        </n-space>
      </n-card>
    </div>
  </n-config-provider>
</template>

<style scoped>
.container {
  padding: 2rem;
  font-family: v-sans;
}

.header {
  margin-bottom: 2rem;
  border-bottom: 1px solid #eee;
  padding-bottom: 1rem;
}

.back-link {
  text-decoration: none;
  color: #18a058;
  font-weight: bold;
}
</style>
