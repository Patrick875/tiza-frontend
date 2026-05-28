<template>
  <div
    class="w-full relative cursor-pointer shadow-sm flex flex-col justify-between overflow-clip rounded-lg h-[50vh] bg-white outline outline-emerald-900/20"
  >
    <div
      class="w-fit absolute right-2 top-2 rounded-md bg-emerald-700 flex gap-2 items-center capitalize text-white font-normal text-xs px-4 py-1.5"
    >
      {{ prod.status }}
    </div>
    <img
      :src="prod.altImage"
      :alt="prod.name"
      class="h-[30vh] w-full object-cover"
    />

    <div class="p-4 flex-1 flex flex-col justify-between">
      <div>
        <div
          v-if="prod.isLessorVerified"
          class="w-fit flex gap-2 items-center p-1 px-2 font-semibold text-green-800 uppercase text-xs rounded-sm border border-[#4CBCAF] bg-green-50"
        >
          <Verified :size="14" class="text-green-700" />
          verified lessor
        </div>
        <p class="text-lg font-bold">{{ prod.name }}</p>
        <div class="flex justify-between items-center">
          <div class="text-orange-900 flex gap-1 items-center">
            <Star :size="16" />
            <div class="relative">
              <p class="font-semibold">{{ prod.rating }}</p>
              <p class="text-xs absolute top-0 left-4">(42)</p>
            </div>
          </div>
          <div>
            <div
              v-if="prod.distanceTo"
              class="flex gap-1 justify-end items-center text-sm"
            >
              <MapPin :size="16" class="text-primary" />
              <p>{{ prod.distanceTo }} km</p>
            </div>
            <p v-if="prod.location" class="text-sm text-end font-semibold">
              {{ prod.location }}
            </p>
          </div>
        </div>
        <p v-if="prod.category" class="text-gray-500 capitalize text-sm">
          {{ prod.category }}
        </p>
      </div>
      <hr class="text-emerald-800/20 my-2" />
      <div class="flex justify-between items-center">
        <p>
          {{ prod.price }} /
          <span class="lowercase">{{ prod.leasingType }}</span>
        </p>
        <router-link :to="`/listings/${prod.id}`" class="text-primary"
          >View details</router-link
        >
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ProductItem } from "@/types";
import { MapPin, Star, Verified } from "@lucide/vue";

type Props = {
  product: ProductItem;
};
const { product: prod } = defineProps<Props>();
</script>

<style scoped></style>
