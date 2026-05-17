<template>
  <main class="bg-[#f6f8f7] min-h-screen">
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
