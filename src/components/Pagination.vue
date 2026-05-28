<template>
  <div
    class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
  >
    <p class="text-sm text-gray-500 text-center md:text-start">
      Showing page {{ currentPage }} of {{ totalPages }}
      <span v-if="totalItems">({{ totalItems }} items)</span>
    </p>

    <div class="flex items-center gap-3">
      <div v-if="showPageSize" class="flex items-center gap-2">
        <label class="text-sm text-gray-500">Rows:</label>

        <select
          :value="itemsPerPage"
          class="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white"
          @change="onItemsPerPageChange"
        >
          <option
            v-for="option in pageSizeOptions"
            :key="option"
            :value="option"
          >
            {{ option }}
          </option>
        </select>
      </div>

      <button
        class="px-3 py-2 border rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        :disabled="currentPage <= 1"
        @click="emits('selectedPage', currentPage - 1)"
      >
        Previous
      </button>

      <div class="flex items-center gap-1">
        <button
          v-for="page in visiblePages"
          :key="page"
          class="px-3 py-2 border rounded-md cursor-pointer"
          :class="
            page === currentPage
              ? 'bg-primary text-white'
              : 'bg-white text-black'
          "
          @click="
            () => {
              emits('selectedPage', page);
            }
          "
        >
          {{ page }}
        </button>
      </div>

      <button
        class="px-3 py-2 border cursor-pointer rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
        :disabled="currentPage >= totalPages"
        @click="emits('selectedPage', currentPage + 1)"
      >
        Next
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

type Props = {
  totalPages: number;
  totalItems: number;
  currentPage: number;
  itemsPerPage: number;
  handleItemsPerPageChange: (itemsPerPage: number) => void;
  showPageSize?: boolean;
  pageSizeOptions?: number[];
};

const emits = defineEmits<{ selectedPage: [page: number] }>();

const props = withDefaults(defineProps<Props>(), {
  showPageSize: false,
  pageSizeOptions: () => [10, 20, 50, 100],
});

const visiblePages = computed(() => {
  const pages: number[] = [];

  const start = Math.max(1, props.currentPage - 2);
  const end = Math.min(props.totalPages, props.currentPage + 2);

  for (let page = start; page <= end; page++) {
    pages.push(page);
  }

  return pages;
});

function onItemsPerPageChange(event: Event) {
  const value = Number((event.target as HTMLSelectElement).value);

  props.handleItemsPerPageChange(value);
}
</script>
