<template>
  <div class="min-h-screen bg-white">
    <div
      :class="
        cn(
          'w-[94%] md:w-[90%] md:p-6 relative  mx-auto flex',
          viewMobileFilters && 'mt-0! w-full',
        )
      "
    >
      <div
        :class="
          cn(
            ' hidden md:block py-8 px-8 md:px-4',
            !isMobile
              ? 'w-[30%] bg-gray-50 rounded-xl'
              : viewMobileFilters
                ? 'block absolute w-full bg-white z-10 h-screen'
                : 'w-[30%]',
          )
        "
      >
        <div class="md:hidden flex justify-end">
          <button
            @click="viewMobileFilters = false"
            class="flex gap-1 items-center text-sm mb-3 py-2 pl-2"
          >
            Close filters
          </button>
        </div>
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
              <div class="flex gap-2 items-center flex-wrap">
                <div class="space-y-3 flex-1">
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
                <div class="space-y-3 flex-1">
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
            <div class="my-3 flex gap-6 items-center flex-wrap">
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
      <div class="w-full md:w-[90%] mx-auto p-4 md:p-6">
        <!-- Desktop sticky search -->
        <div
          class="hidden md:flex items-center justify-center sticky top-0 z-20 py-3"
        >
          <div class="w-1/2">
            <div
              class="w-full sm:w-fit sm:h-12 flex border-b border-gray-100 flex-col sm:flex-row sm:items-center gap-2 bg-white rounded-md shadow-md p-3"
            >
              <div class="flex gap-2 items-center">
                <Search :size="20" class="text-primary" />
                <input
                  class="p-2 h-full w-full bg-transparent outline-none ring-none border-none focus:outline-none focus:border-none placeholder:font-light"
                  placeholder="what do you need"
                  v-model="productQuery"
                />
              </div>
              <div
                class="flex gap-2 items-center md:border-l border-l-primary sm:px-4"
              >
                <MapPin :size="20" class="text-primary" />
                <input
                  class="ml-4 p-2 w-full h-full bg-transparent outline-none ring-none border-none focus:outline-none focus:border-none placeholder:font-light"
                  placeholder="Kigali, Kagugu"
                  v-model="locationQuery"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="py-4 md:py-8 flex flex-col md:flex-row justify-between">
          <div class="space-y-2">
            <p class="font-semibold my-2">Avaiable Rentals</p>
            <p class="hidden md:block text-gray-600">
              Showing {{ pageItems }} results of {{ totalItems }} for your area
            </p>
          </div>
          <div className="hidden md:block">
            <select
              class="rounded-md p-2 px-4 text-sm bg-white active:outline-primary cursor-pointer"
              v-model="sortSetting"
            >
              <option
                class="px-2"
                v-for="setting in sortOptions"
                :key="setting.value"
                :value="setting.value"
              >
                {{ setting.label }}
              </option>
            </select>
          </div>

          <!-- Mobile search + filters -->
          <div class="space-y-3 block md:hidden">
            <div class="flex items-center gap-3">
              <div class="flex-1 flex flex-col gap-2">
                <!-- Mobile keyword search -->
                <div
                  class="h-10 py-2 pl-3 flex items-center gap-2 border rounded-md border-gray-400 bg-white"
                >
                  <Search :size="18" class="text-primary shrink-0" />
                  <input
                    type="text"
                    placeholder="Search tools, gear, electronics"
                    class="w-full h-full border-0 outline-none focus:ring-0 bg-transparent text-sm"
                    v-model="productQuery"
                  />
                </div>
                <!-- Mobile location search -->
                <div
                  class="h-10 py-2 pl-3 flex items-center gap-2 border rounded-md border-gray-400 bg-white"
                >
                  <MapPin :size="18" class="text-primary shrink-0" />
                  <input
                    type="text"
                    placeholder="Kigali, Kagugu"
                    class="w-full h-full border-0 outline-none focus:ring-0 bg-transparent text-sm"
                    v-model="locationQuery"
                  />
                </div>
              </div>
              <button
                @click="viewMobileFilters = !viewMobileFilters"
                class="shrink-0 self-start mt-1"
              >
                <ListFilter />
              </button>
            </div>
            <div class="w-full overflow-x-auto flex gap-4 items-center">
              <AppliedFilters
                :display-filters="displayFilters"
                @remove-filter="handleRemoveFilter"
              />
            </div>
          </div>

          <div class="my-2 flex items-center justify-between md:hidden">
            <p class="text-sm p-2">{{ pageItems }} of {{ totalItems }}</p>
            <div class="w-1/2">
              <select
                class="rounded-md w-full p-2 px-4 text-sm bg-white active:outline-primary cursor-pointer"
                v-model="sortSetting"
              >
                <option
                  class="px-2"
                  v-for="setting in sortOptions"
                  :key="setting.value"
                  :value="setting.value"
                >
                  {{ setting.label }}
                </option>
              </select>
            </div>
          </div>
        </div>

        <div class="hidden md:block transition-all duration-300 ease-in-out">
          <AppliedFilters
            :display-filters="displayFilters"
            @remove-filter="handleRemoveFilter"
          />
        </div>
        <ProductsList
          :products="products || []"
          :is-empty="products?.length === 0"
          :loading="isLoading"
        />
        <div class="w-full mt-12 flex justify-center mb-20">
          <Pagination
            :total-pages="totalPages || 1"
            :total-items="totalItems || 0"
            :current-page="currentPage || 1"
            :items-per-page="itemsPerPage || 5"
            @selected-page="handlePageChange"
            :handle-items-per-page-change="() => {}"
            :show-page-size="false"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import AppliedFilters from "../AppliedFilters.vue";
import {
  useGetAllProductsQuery,
  type ProductQueryProps,
} from "@/queries/products.queries";
import ProductsList from "../ProductsList.vue";
import Pagination from "../Pagination.vue";
import { useCategoriesQuery } from "@/queries/category.queries";
import { cn } from "@/utils";
import type { ProductsFlters, SortParam } from "@/types";
import { sortOptions } from "@/utils/constants";
import { ListFilter, MapPin, Search } from "@lucide/vue";
import { useIsMobile } from "@/composables/isMobile";

const { isMobile } = useIsMobile();

const currentPage = ref(1);
const itemsPerPage = ref(10);

const viewMobileFilters = ref(false);
const productQuery = ref("");
const locationQuery = ref("");

const currentFilters = ref<ProductsFlters>({
  minPrice: undefined,
  maxPrice: undefined,
  categories: [],
  distance: undefined,
  rating: undefined,
});

const sortSetting = ref<SortParam>("rating,desc");

const queryParams = computed<ProductQueryProps>(() => ({
  page: currentPage.value,
  size: itemsPerPage.value,
  minPrice: currentFilters.value.minPrice,
  maxPrice: currentFilters.value.maxPrice,
  categories: currentFilters.value.categories.join(","),
  rating: currentFilters.value.rating,
  distance: currentFilters.value.distance,
  sort: sortSetting.value,
  query: productQuery.value,
  location: locationQuery.value,
}));

const { data, isLoading } = useGetAllProductsQuery(queryParams);
const { data: categoriesData } = useCategoriesQuery();

const categories =
  computed(() => {
    return categoriesData.value;
  }) ?? [];

const products =
  computed(() => {
    return data.value?.data;
  }) ?? [];

const pagination = computed(() => data.value?.metaInfo?.pagination);
const totalItems = computed(() => pagination.value?.totalItems ?? 0);
const totalPages = computed(() => pagination.value?.totalPages ?? 1);
const pageItems = computed(() => products.value?.length ?? 0);

const handlePageChange = (page: number) => {
  currentPage.value = page;
};

const filterDistances = ["5", "10", "25", "50"];

const displayFilters = computed(() => ({
  minPrice: currentFilters.value.minPrice
    ? `Price above ${currentFilters.value.minPrice}`
    : "",

  maxPrice: currentFilters.value.maxPrice
    ? `Price below ${currentFilters.value.maxPrice}`
    : "",

  categories:
    categoriesData.value
      ?.filter((cat) => currentFilters.value.categories.includes(cat.name))
      .map((cat) => cat.name)
      .join(", ") || "",

  distance: currentFilters.value.distance
    ? `In ${currentFilters.value.distance} Kms near me`
    : "",

  rating: currentFilters.value.rating
    ? `With  ${currentFilters.value.rating} star${filterRating.value > 1 ? "s" : ""} rating`
    : "",
}));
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
};
const selectedDist = ref<string>("");
const filterRating = ref<number>(0);
const handleFilterRating = (index: number) => {
  filterRating.value = index + 1;
};
const handleRemoveFilter = (filter: keyof ProductsFlters) => {
  if (filter === "categories") {
    currentFilters.value.categories = [];
    return;
  }

  if (filter === "minPrice") {
    currentFilters.value.minPrice = undefined;
    return;
  }

  if (filter === "maxPrice") {
    currentFilters.value.maxPrice = undefined;
    return;
  }

  if (filter === "distance") {
    selectedDist.value = "";
    currentFilters.value.distance = undefined;
    return;
  }

  if (filter === "rating") {
    filterRating.value = 0;
    currentFilters.value.rating = undefined;
    return;
  }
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
};

watch(
  () => [
    currentFilters.value.minPrice,
    currentFilters.value.maxPrice,
    currentFilters.value.categories,
    currentFilters.value.distance,
    currentFilters.value.rating,
    itemsPerPage.value,
  ],
  () => {
    currentPage.value = 1;
  },
  { deep: true },
);
</script>

<style scoped>
.p-splitbutton-dropdown {
  background-color: white;
  color: black;
}
</style>
