<template>
  <div v-if="currentFilters.length > 0">
    <div class="flex gap-4 flex-wrap">
      <button
        v-for="(filter, index) in currentFilters"
        :key="index"
        @click="emits('removeFilter', filter.label)"
        class="rounded-full bg-[#4CBCAF] flex gap-2 items-center font-semibold text-sm px-4 py-1 capitalize transition-all duration-150 ease-in-out"
      >
        {{ filter.label }} : {{ filter.value }}
        <X :size="14" class="cursor-pointer" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ProductsFlters } from "@/types";
import { X } from "@lucide/vue";
import { toRefs, computed } from "vue";

type Props = {
  displayFilters?: Record<keyof ProductsFlters, string>;
};

const props = defineProps<Props>();
const emits = defineEmits<{ removeFilter: [key: keyof ProductsFlters] }>();

const { displayFilters } = toRefs(props);

const currentFilters = computed(() => {
  const filters = displayFilters.value;
  if (!filters) return [];

  return (Object.keys(filters) as Array<keyof ProductsFlters>)
    .filter((key) => Boolean(filters[key]))
    .map((key) => ({
      label: key,
      value: filters[key],
    }));
});
</script>

<style scoped></style>
