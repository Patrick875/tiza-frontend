<template>
  <PageLoader
    :is-loading="isLoading"
    :fullscreen="true"
    class="min-h-screen flex flex-col justify-center"
  >
    <div class="min-h-screen bg-gray-50">
      <div
        class="w-[96%] md:w-[90%] md:p-6 mx-auto flex flex-col md:flex-row gap-6 md:items-start"
      >
        <div class="flex-1 space-y-8">
          <ListingImageViewer
            :images="
              product?.images?.map((img) => ({
                src: img,
                alt: product?.name,
              })) as Image[]
            "
            :is-single="false"
            :allow-zooming-effect="true"
            :zoom-scale="8"
          />

          <div class="block md:hidden">
            <ListingBookingCard
              class="sticky top-6 self-start"
              v-if="product"
              :product="product"
            />
          </div>
          <!-- DESCRIPTION -->
          <div class="space-y-4">
            <section class="bg-white rounded-xl border p-6 space-y-4">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <p class="text-3xl font-semibold">Description</p>
                  <p class="text-sm text-gray-500 mt-1">
                    Everything you need to know before renting this item.
                  </p>
                </div>

                <Badge
                  v-if="product?.status"
                  class="capitalize bg-emerald-100 text-emerald-700"
                >
                  {{ product.status }}
                </Badge>
              </div>

              <p class="text-base leading-7 text-gray-700">
                {{ product?.description }}
              </p>

              <div
                v-if="product?.tags?.length"
                class="flex flex-wrap gap-2 pt-2"
              >
                <span
                  v-for="tag in product.tags"
                  :key="tag"
                  class="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm capitalize"
                >
                  {{ tag }}
                </span>
              </div>
            </section>

            <!-- QUICK FACTS -->
            <section class="bg-white rounded-xl border p-6 space-y-5">
              <div>
                <p class="text-xl md:text-2xl font-semibold">Quick facts</p>
                <p class="text-sm text-gray-500">
                  Key details about this listing.
                </p>
              </div>

              <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div class="rounded-md bg-gray-50 border p-4">
                  <p class="text-xs text-gray-500">Category</p>
                  <p class="font-semibold">{{ product?.category }}</p>
                </div>

                <div class="rounded-md bg-gray-50 border p-4">
                  <p class="text-xs text-gray-500">Condition</p>
                  <p class="font-semibold capitalize">
                    {{ product?.condition }}
                  </p>
                </div>

                <div class="rounded-md bg-gray-50 border p-4">
                  <p class="text-xs text-gray-500">Location</p>
                  <p class="font-semibold">{{ product?.location }}</p>
                </div>

                <div class="rounded-md bg-gray-50 border p-4">
                  <p class="text-xs text-gray-500">Distance</p>
                  <p class="font-semibold">{{ product?.distanceTo }} km away</p>
                </div>

                <div class="rounded-md bg-gray-50 border p-4">
                  <p class="text-xs text-gray-500">Minimum rental</p>
                  <p class="font-semibold">
                    {{ product?.minimumRentalPeriod }}
                    {{ product?.leasingType?.toLowerCase() }}
                  </p>
                </div>

                <div class="rounded-md bg-gray-50 border p-4">
                  <p class="text-xs text-gray-500">Views</p>
                  <p class="font-semibold">{{ product?.viewCount }}</p>
                </div>

                <div class="rounded-md bg-gray-50 border p-4">
                  <p class="text-xs text-gray-500">Available from</p>
                  <p class="font-semibold">
                    {{
                      new Date(
                        product?.availableFrom || "",
                      ).toLocaleDateString()
                    }}
                  </p>
                </div>

                <div class="rounded-md bg-gray-50 border p-4">
                  <p class="text-xs text-gray-500">Featured</p>
                  <p class="font-semibold">
                    {{ product?.isFeatured ? "Yes" : "No" }}
                  </p>
                </div>
              </div>
            </section>

            <!-- INCLUDED ITEMS -->
            <section
              v-if="product?.includedItems?.length"
              class="bg-white rounded-xl border p-6 space-y-5"
            >
              <div>
                <p class="text-xl md:text-2xl font-semibold">
                  What is included
                </p>
                <p class="text-sm text-gray-500">
                  Items you should receive from the lessor.
                </p>
              </div>

              <div class="grid md:grid-cols-2 gap-3">
                <div
                  v-for="item in product.includedItems"
                  :key="item.name"
                  class="rounded-xl border bg-gray-50 p-4"
                >
                  <div class="flex items-center justify-between gap-3">
                    <p class="font-medium">{{ item.name }}</p>
                    <span
                      class="text-sm bg-white border rounded-full px-2 py-1"
                    >
                      {{ item.quantity }}x
                    </span>
                  </div>

                  <p v-if="item.note" class="text-sm text-gray-500 mt-2">
                    {{ item.note }}
                  </p>
                </div>
              </div>
            </section>

            <!-- DELIVERY AND TERMS -->
            <section class="bg-white rounded-xl border p-6 space-y-5">
              <div>
                <p class="text-xl md:text-2xl font-semibold">
                  Delivery & rental terms
                </p>
                <p class="text-sm text-gray-500">
                  Review delivery, deposit, and cancellation details.
                </p>
              </div>

              <div class="grid md:grid-cols-2 gap-4">
                <div class="rounded-xl border p-5">
                  <p class="font-semibold">Delivery</p>
                  <p class="text-sm text-gray-500 mt-1">
                    {{
                      product?.deliveryAvailable
                        ? "Delivery is available for this item."
                        : "Delivery is not available for this item."
                    }}
                  </p>

                  <p
                    v-if="product?.deliveryAvailable"
                    class="mt-3 text-primary font-semibold"
                  >
                    {{ product?.currency }}
                    {{ product?.deliveryFee?.toLocaleString() }}
                  </p>
                </div>

                <div class="rounded-xl border p-5">
                  <p class="font-semibold">Security deposit</p>
                  <p class="text-sm text-gray-500 mt-1">
                    Refundable amount held for protection.
                  </p>

                  <p class="mt-3 text-primary font-semibold">
                    {{ product?.currency }}
                    {{ product?.securityDeposit?.toLocaleString() }}
                  </p>
                </div>

                <div class="rounded-xl border p-5">
                  <p class="font-semibold">Cancellation policy</p>
                  <p class="text-sm text-gray-500 mt-1 capitalize">
                    {{ product?.cancellationPolicy }}
                  </p>
                </div>

                <div class="rounded-xl border p-5">
                  <p class="font-semibold">Leasing type</p>
                  <p class="text-sm text-gray-500 mt-1 capitalize">
                    Charged per {{ product?.leasingType?.toLowerCase() }}
                  </p>
                </div>
              </div>
            </section>

            <!-- RULES -->
            <section
              v-if="product?.rules?.length"
              class="bg-white rounded-xl border p-6 space-y-5"
            >
              <div>
                <p class="text-xl md:text-2xl font-semibold">Rental rules</p>
                <p class="text-sm text-gray-500">
                  Please follow these rules while using the item.
                </p>
              </div>

              <ul class="space-y-3">
                <li
                  v-for="rule in product.rules"
                  :key="rule"
                  class="flex items-center gap-3 text-gray-700"
                >
                  <span class="w-2 h-2 rounded-full bg-primary"></span>
                  {{ rule }}
                </li>
              </ul>
            </section>

            <!-- REVIEWS -->
            <section
              v-if="product?.reviews?.length"
              class="bg-white rounded-xl border p-6 space-y-6"
            >
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-xl md:text-2xl font-semibold">Reviews</p>
                  <p class="text-sm text-gray-500">
                    {{ product?.reviewCount }} reviews from previous renters.
                  </p>
                </div>

                <div class="flex items-center gap-1 text-orange-900">
                  <Star :size="18" class="fill-current" />
                  <span class="font-semibold">{{ product?.rating }}</span>
                </div>
              </div>

              <div
                v-for="review in product.reviews"
                :key="review.id"
                class="border-t pt-5 first:border-t-0 first:pt-0"
              >
                <div class="flex gap-3 items-center">
                  <img
                    :src="review.reviewerAvatar"
                    class="w-12 h-12 rounded-full object-cover"
                    alt=""
                  />

                  <div>
                    <p class="font-semibold">{{ review.reviewerName }}</p>

                    <div class="flex items-center gap-2 text-sm text-gray-500">
                      <div class="flex text-orange-900">
                        <Star
                          v-for="i in review.rating"
                          :key="i"
                          :size="13"
                          class="fill-current"
                        />
                      </div>

                      <span>
                        {{ new Date(review.createdAt).toLocaleDateString() }}
                      </span>
                    </div>
                  </div>
                </div>

                <p class="mt-3 text-gray-700 leading-6">
                  {{ review.comment }}
                </p>
              </div>
            </section>
          </div>
        </div>

        <ListingBookingCard
          class="hidden md:block sticky top-6 self-start"
          v-if="product"
          :product="product"
        />
      </div>
    </div>
  </PageLoader>
</template>

<script setup lang="ts">
import { useGetProductByIdQuery } from "@/queries/products.queries";
import { computed } from "vue";
import { useRoute } from "vue-router";
import PageLoader from "./PageLoader.vue";
import Badge from "../ui/Badge.vue";
import { Star } from "@lucide/vue";
import ListingImageViewer from "../ListingImageViewer.vue";
import type { Image } from "@/types";

import ListingBookingCard from "../ListingBookingCard.vue";

const route = useRoute();
const { listingId } = route.params;
const { data, isLoading } = useGetProductByIdQuery(listingId as string);

const product =
  computed(() => {
    return data.value;
  }) ?? [];
</script>

<style scoped></style>
