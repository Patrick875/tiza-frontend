<template>
  <div :class="cn(props.class, 'h-10 w-10 rounded-full overflow-hidden')">
    <img class="w-full h-full object-cover" v-if="src" :src="src" :alt="alt" />
    <div
      v-else
      class="text-sm font-semibold w-full h-full bg-gray-100 flex justify-center items-center"
    >
      {{ fallbackText || "A" }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { cn } from "@/utils";

type Props = {
  src?: string;
  alt?: string;
  fallbackText?: string;
  class?: string;
};

const props = defineProps<Props>();
</script>
