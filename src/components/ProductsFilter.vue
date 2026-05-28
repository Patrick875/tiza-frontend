<template>
  <div>
    <div class="w-full flex justify-between items-center">
      <p>Filters</p>
      <button
        class="text-primary font-semibold cursor-pointer"
        @click="handleClearAllFilters"
      >
        Clear all
      </button>
    </div>
    <div class="my-8">
      <div class="">
        <p class="text-gray-400">CATEGORY</p>
        <div class="my-3 space-y-4">
          <div
            v-for="categ in categories"
            :key="categ.id"
            class="flex gap-2 items-center"
          >
            <input
              type="checkbox"
              :id="`category-${categ.id}`"
              :name="categ.name"
              :value="categ.name"
              v-model="currentFilters.categories"
            />
            <label
              :for="`category-${categ.id}`"
              :name="categ.name"
              class="text-sm"
              >{{ categ.name }}</label
            >
          </div>
        </div>
      </div>
      <div class="">
        <p class="text-gray-400">PRICE RANGE</p>
        <div class="my-3 space-y-4 flex gap-6 items-center">
          <div class="flex gap-2 items-center">
            <div class="space-y-3">
              <label for="cate.id" class="text-sm block">Min</label>
              <div class="h-10 w-full border rounded-sm border-gray-400">
                <input
                  class="pl-3 h-full w-full"
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder="RWF 0"
                  v-model="currentFilters.minPrice"
                />
              </div>
            </div>
            <div class="space-y-3">
              <label for="cate.id" class="text-sm block">Max</label>
              <div class="h-10 w-full border rounded-sm border-gray-400">
                <input
                  class="pl-3 h-full w-full"
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder="RWF 0"
                  v-model="currentFilters.maxPrice"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="">
        <p class="text-gray-400">DISTANCE</p>
        <div class="my-3 flex gap-6 items-center">
          <button
            @click="
              () => {
                selectedDist = dist;
                handleFilters('distance', dist);
              }
            "
            v-for="dist in filterDistances"
            :key="dist"
            :class="
              cn(
                'rounded-md p-3 w-20 border border-gray-300 text-gray-400 ',
                selectedDist === dist &&
                  'bg-primary text-white border-2 border-emerald-800',
              )
            "
          >
            {{ dist }} km
          </button>
        </div>
      </div>
      <div class="">
        <p class="text-gray-400">MINIMUM RATING</p>
        <div class="my-3 flex gap-6 items-center">
          <button
            @click="
              () => {
                handleFilterRating(index);
                handleFilters('rating', index + 1);
              }
            "
            v-for="(star, index) in Array.from(Array(5).keys())"
            :key="star"
            :class="cn('text-gray-400 cursor-pointer')"
          >
            <v-icon v-if="filterRating <= index" name="hi-star" />
            <v-icon
              v-else
              name="hi-solid-star"
              fill="#00867b"
              animation="pulse"
            />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCategoriesQuery } from "@/queries/category.queries";
import { useFiltersStore } from "@/store/filtersStore";
import type { ProductsFlters } from "@/types";
import { cn, generateFilterKey } from "@/utils";
import { computed, ref, watch } from "vue";

const filterDistances = ["5", "10", "25", "50"];
const selectedDist = ref<string>("");
const filterRating = ref<number>(0);

const filterKey = generateFilterKey("products", "explore");

const { clearAllFilters } = useFiltersStore();

const currentFilters = ref<ProductsFlters>({
  minPrice: undefined,
  maxPrice: undefined,
  categories: [],
  distance: undefined,
  rating: undefined,
});
const { data: categoriesData } = useCategoriesQuery();

const categories =
  computed(() => {
    return categoriesData.value;
  }) ?? [];

const handleFilterRating = (index: number) => {
  filterRating.value = index + 1;
};
const handleClearAllFilters = () => {
  currentFilters.value = {
    minPrice: undefined,
    maxPrice: undefined,
    categories: [],
    distance: "",
    rating: 0,
  };
  filterRating.value = 0;
  selectedDist.value = "";
  clearAllFilters(filterKey);
};
const handleFilters = (filter: keyof ProductsFlters, value: any) => {
  if (filter === "categories") {
    if (currentFilters.value.categories.includes(value)) {
      currentFilters.value.categories = currentFilters.value.categories.filter(
        (item) => item !== value,
      );
    } else {
      currentFilters.value.categories.push(value);
    }
    return;
  }
  currentFilters.value[filter] = value;
  // setAppliedFilters(filterKey,[currentFilters.value])
};
watch(
  () => [currentFilters.value],
  () => {},
  { deep: true },
);
</script>

<style scoped></style>
