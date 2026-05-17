<template>
  <div
    class="w-full sm:w-fit sm:h-16 flex flex-col sm:flex-row sm:items-center gap-2 bg-white rounded-md shadow-md p-3"
  >
    <div class="flex gap-2 items-center">
      <Search :size="20" class="text-primary" />
      <input
        class="p-2 h-full w-full bg-transparent outline-none ring-none border-none focus:outline-none focus:border-none placeholder:font-light"
        placeholder="what do you need"
      />
    </div>
    <div class="flex gap-2 items-center md:border-l border-l-primary sm:px-4">
      <MapPin :size="20" class="text-primary" />
      <input
        class="ml-4 p-2 w-full h-full bg-transparent outline-none ring-none border-none focus:outline-none focus:border-none placeholder:font-light"
        placeholder="Kigali, Kagugu"
      />
    </div>
    <button class="py-2 sm:py-3 px-8 bg-primary text-white rounded-md">
      Search
    </button>
  </div>
</template>

<script setup lang="ts">
import { MapPin, Search } from "@lucide/vue";
</script>

<style scoped></style>
