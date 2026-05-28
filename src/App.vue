<template>
  <Toaster position="top-right" rich-colors />
  <router-view />
  <VueQueryDevtools />
</template>

<script setup lang="ts">
import { Toaster } from "vue-sonner";
import "vue-sonner/style.css";
</script>
