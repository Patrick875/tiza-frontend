<template>
  <div class="my-4 md:my-6 py-6">
    <div
      v-if="loading"
      data-testid="products-loading"
      class="grid grid-cols-1 md:grid-cols-4 gap-6"
    >
      <div
        v-for="item in 6"
        :key="item"
        data-testid="product-skeleton"
        class="h-[50vh] rounded-lg bg-gray-200 animate-pulse"
      />
    </div>

    <div
      v-else-if="isEmpty || products.length === 0"
      data-testid="products-empty"
      class="py-12 text-center text-gray-500"
    >
      No products found.
    </div>

    <div
      v-else
      data-testid="products-list"
      class="grid grid-cols-1 md:grid-cols-3 gap-6"
    >
      <ProductItem
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ProductItem as ProductItemType } from "@/types";
import ProductItem from "./ProductItem.vue";
import { toRefs } from "vue";

type Props = {
  products: ProductItemType[];
  loading?: boolean;
  isEmpty?: boolean;
};

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  isEmpty: false,
});

const { products, loading, isEmpty } = toRefs(props);
console.log("products", products.value.length);
</script>
