<template>
  <main class="bg-[#f5faf6] min-h-screen">
    <Navbar :isAuthenticated="false" />
    <RouterView />
    <Footer />
  </main>
</template>

<script setup lang="ts">
import { RouterView } from "vue-router";
import Footer from "../Footer.vue";
import Navbar from "../Navbar.vue";
</script>

<style scoped></style>
