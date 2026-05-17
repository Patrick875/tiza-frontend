<template>
  <main class="bg-[#f6f8f7] min-h-screen">
    <section class="w-[90%] sm:h-[90vh] mx-auto">
      <div
        class="flex flex-col-reverse sm:flex-row gap-2 sm:items-center h-full"
      >
        <div class="space-y-4 w-full sm:w-1/2 mt-12 sm:mt-0">
          <h1 class="text-4xl w-full md:w-[80%] font-semibold">
            Rent what you need,
            <span class="text-primary font-bold"> lend what you don't .</span>
          </h1>
          <p class="w-full md:w-[80%] text-lg">
            The secure peer-to-peer marketplace for gear, tools, and everyday
            items. Save money, earn extra, and build community.
          </p>
          <div class="w-full">
            <ItemSearch />
          </div>
          <div
            v-if="tredingItems.length"
            class="space-y-3 sm:space-y-1 py-4 sm:py-0"
          >
            <p>Trending:</p>
            <div class="flex gap-2 flex-wrap">
              <Badge v-for="(item, index) in tredingItems" :key="index">{{
                item
              }}</Badge>
            </div>
          </div>
        </div>
        <div class="relative hidden sm:block w-full sm:w-1/2">
          <div class="w-full relative h-[70vh]">
            <img
              :src="heroImage"
              alt="hero-image"
              class="rounded-2xl w-full h-full object-cover"
            />
            <div
              ref="cardRef"
              class="hidden sm:block rounded-lg bg-white p-6 shadow-lg w-full md:w-[60%] sm:absolute bottom-[-10%] left-[-10%]"
            >
              <div class="flex items-center gap-6">
                <div
                  class="rounded-full bg-emerald-700/20 flex items-center justify-center h-18 w-18"
                >
                  <Verified class="text-emerald-700" />
                </div>
                <div class="space-y-1">
                  <p class="font-semibold">Verified community</p>
                  <p>100k+ secure rentals</p>
                </div>
              </div>
              <p class="italic text-neutral text-lg">
                "Found exactly what I needed for my weekend trip in minutes!"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="min-h-[30vh] bg-emerald-800/5 py-6">
      <div class="w-[90%] mx-auto">
        <div class="flex flex-col sm:flex-row justify-between items-end">
          <div class="space-y-1 self-start">
            <p class="text-3xl font-semibold">Browse by Category</p>
            <p>Explore thousands of items available for rent.</p>
          </div>
          <button
            class="group cursor-pointer text-primary bg-transparent text-base font-semibold px-4 py-2 inline-flex items-center gap-2"
          >
            <span class="group-hover:-translate-x-1 transition-all duration-300"
              >View all</span
            >
            <ArrowRight />
          </button>
        </div>
        <div
          class="grid grid-cols-2 sm:grid-cols-5 gap-4 justify-between my-6 px-4 sm:px-0"
        >
          <button
            v-for="categ in categories"
            :key="categ.id"
            class="cursor-pointer transition-all duration-200 rounded-md flex-1 h-[16vh] p-6 flex justify-center items-center bg-white outline outline-emerald-700 group hover:outline-2 hover:outline-emerald-800"
          >
            <div>
              <div
                class="rounded-full bg-emerald-700/20 flex items-center justify-center h-18 w-18 group-hover:bg-emerald-800"
              >
                <component
                  :is="categ.icon"
                  class="text-primary group-hover:text-white transition-all duration-200"
                  :size="32"
                  :stroke-width="2"
                />
              </div>
              <div class="text-center text-semibold">{{ categ.name }}</div>
            </div>
          </button>
        </div>
      </div>
    </section>
    <section class="min-h-[60vh] bg-white py-6">
      <div class="md:w-[90%] mx-auto">
        <div
          class="w-[90%] mx-auto flex flex-col sm:flex-row sm:justify-between sm:items-end"
        >
          <div class="space-y-1">
            <p class="text-3xl font-semibold">Featured listings</p>
          </div>
          <button
            v-if="!isMobile"
            class="group cursor-pointer text-primary bg-transparent text-base font-semibold px-4 py-2"
          >
            Explore more
          </button>
        </div>
        <div
          class="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-2 my-6 px-4 sm:px-0"
        >
          <ProductItem
            v-for="prod in products?.slice(0, 4)"
            :key="prod.id"
            :product="prod"
            class="w-full cursor-pointer shadow-sm flex flex-col justify-between overflow-clip rounded-lg h-[50vh] bg-white outline outline-emerald-900/20"
          />
        </div>
        <div v-if="isMobile" class="flex justify-center">
          <button
            class="group cursor-pointer text-primary bg-transparent text-base font-semibold px-4 py-2"
          >
            Explore more
          </button>
        </div>
      </div>
    </section>
    <section class="min-h-[60vh] bg-emerald-800/5 py-6">
      <div class="w-[90%] mx-auto">
        <div class="text-center space-y-4 mb-6">
          <p class="text-4xl font-bold">How it works</p>
          <p>
            Tiza makes it easy and safe to rent items from people you can trust.
          </p>
        </div>
        <div class="flex gap-6 flex-col sm:flex-row sm:items-center">
          <div class="min-h-[60vh] sm:w-1/2 rounded-lg bg-white shadow-sm p-6">
            <div class="flex items-center gap-3">
              <div
                class="rounded-full bg-emerald-700/20 flex items-center justify-center h-10 w-10"
              >
                <Clipboard :size="16" class="text-emerald-700" />
              </div>
              <p class="font-bold text-xl">For Renters</p>
            </div>
            <div class="mt-10 flex flex-col gap-10">
              <div class="">
                <div class="flex gap-4">
                  <div
                    class="rounded-full bg-emerald-800 flex items-center justify-center h-8 w-8"
                  >
                    <p class="text-white text-sm">1</p>
                  </div>
                  <div class="w-[70%]">
                    <p class="font-semibold mb-2">Find what you need</p>
                    <p class="font-light">
                      Browse verified listings in your local area by category or
                      distance.
                    </p>
                  </div>
                </div>
              </div>
              <div class="">
                <div class="flex gap-4">
                  <div
                    class="rounded-full bg-emerald-800 flex items-center justify-center h-8 w-8"
                  >
                    <p class="text-white text-sm">2</p>
                  </div>
                  <div class="w-[70%]">
                    <p class="font-semibold mb-2">Book instantly</p>
                    <p class="font-light">
                      Select dates and pay securely through our protected
                      platform.
                    </p>
                  </div>
                </div>
              </div>
              <div class="">
                <div class="flex gap-4">
                  <div
                    class="rounded-full bg-emerald-800 flex items-center justify-center h-8 w-8"
                  >
                    <p class="text-white text-sm">3</p>
                  </div>
                  <div class="w-[70%]">
                    <p class="font-semibold mb-2">Pick up & Enjoy</p>
                    <p class="font-light">
                      Meet your neighbor, grab the item, and get to work or
                      play.
                    </p>
                  </div>
                </div>
              </div>
              <button class="bg-emerald-900 rounded-md text-white h-12">
                Find a rental
              </button>
            </div>
          </div>
          <div class="min-h-[60vh] sm:w-1/2 rounded-lg bg-white shadow-sm p-6">
            <div class="flex items-center gap-3">
              <div
                class="rounded-full bg-orange-900/20 flex items-center justify-center h-10 w-10"
              >
                <Store :size="16" class="text-orange-950" />
              </div>
              <p class="font-bold text-xl">For Lessors</p>
            </div>
            <div class="mt-10 flex flex-col gap-10">
              <div class="">
                <div class="flex gap-4">
                  <div
                    class="rounded-full bg-orange-800 flex items-center justify-center h-8 w-8"
                  >
                    <p class="text-white text-sm">1</p>
                  </div>
                  <div class="w-[70%]">
                    <p class="font-semibold mb-2">List your gear</p>
                    <p class="font-light">
                      Snap a few photos and set your daily or weekly rental
                      rates.
                    </p>
                  </div>
                </div>
              </div>
              <div class="">
                <div class="flex gap-4">
                  <div
                    class="rounded-full bg-orange-800 flex items-center justify-center h-8 w-8"
                  >
                    <p class="text-white text-sm">2</p>
                  </div>
                  <div class="w-[70%]">
                    <p class="font-semibold mb-2">Approve requests</p>
                    <p class="font-light">
                      Review renter profiles and ratings before accepting a
                      booking.
                    </p>
                  </div>
                </div>
              </div>
              <div class="">
                <div class="flex gap-4">
                  <div
                    class="rounded-full bg-orange-800 flex items-center justify-center h-8 w-8"
                  >
                    <p class="text-white text-sm">3</p>
                  </div>
                  <div class="w-[70%]">
                    <p class="font-semibold mb-2">Earn extra cash</p>
                    <p class="font-light">
                      Get paid directly to your bank account after the rental is
                      complete.
                    </p>
                  </div>
                </div>
              </div>
              <button class="bg-orange-900 rounded-md text-white h-12">
                Lend your gear
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="bg-[#0D9488] min-h-[40vh] flex flex-col justify-center">
      <div class="w-[90%] mx-auto py-8 sm:py-0">
        <p class="text-white text-center text-2xl font-bold mb-6">
          Protected by Tiza Guarantee
        </p>
        <div
          class="flex flex-col gap-8 sm:gap-0 sm:flex-row justify-between text-white"
        >
          <div>
            <div class="text-center space-y-3">
              <div class="w-full flex justify-center items-center">
                <div
                  class="bg-[#10b1a3] rounded-full w-14 h-14 flex justify-center items-center"
                >
                  <Shield class="text-white" />
                </div>
              </div>
              <p class="texl-xl font-bold">Insurance Included</p>
              <p class="text-gray-200">
                Every rental is covered up to $5,000 for peace of mind.
              </p>
            </div>
          </div>
          <div>
            <div class="text-center space-y-3">
              <div class="w-full flex justify-center items-center">
                <div
                  class="bg-[#10b1a3] rounded-full w-14 h-14 flex justify-center items-center"
                >
                  <Headset class="text-white" />
                </div>
              </div>
              <p class="texl-xl font-bold">24/7 Support</p>
              <p class="text-gray-200">
                Our team is here to help with any issues, anytime.
              </p>
            </div>
          </div>
          <div>
            <div class="text-center space-y-3">
              <div class="w-full flex justify-center items-center">
                <div
                  class="bg-[#10b1a3] rounded-full w-14 h-14 flex justify-center items-center"
                >
                  <LockKeyhole class="text-white" />
                </div>
              </div>
              <p class="texl-xl font-bold">Secure Payments</p>
              <p class="text-gray-200">
                Encoded transaction flow ensuring your data is safe.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
<script lang="ts" setup>
import { computed, onMounted, ref } from "vue";
import { createTimeline, stagger } from "animejs";
import heroImage from "@/assets/images/tiza-hero.png";
import {
  ArrowRight,
  Verified,
  CameraIcon,
  Gamepad2Icon,
  PcCase,
  WrenchIcon,
  Armchair,
  Star,
  Clipboard,
  Store,
  Shield,
  Headset,
  LockKeyhole,
} from "@lucide/vue";
import type { ICategoryItem } from "@/types";
import { useGetAllProductsQuery } from "@/queries/products.queries";
import { useIsMobile } from "@/composables/isMobile";
import ItemSearch from "../ItemSearch.vue";
import ProductItem from "../ProductItem.vue";

const { isMobile } = useIsMobile();

const cardRef = ref<HTMLElement | null>(null);

const tredingItems: string[] = [
  "PS5",
  "JBL speakers",
  "Office printer",
  "Controllers",
];
const categories: ICategoryItem[] = [
  {
    id: 1,
    name: "Cameras",
    icon: CameraIcon,
    createdAt: new Date().toLocaleDateString(),
    updatedAt: new Date().toLocaleDateString(),
  },
  {
    id: 2,
    name: "Gaming",
    icon: Gamepad2Icon,
    createdAt: new Date().toLocaleDateString(),
    updatedAt: new Date().toLocaleDateString(),
  },
  {
    id: 3,
    name: "Electronics",
    icon: PcCase,
    createdAt: new Date().toLocaleDateString(),
    updatedAt: new Date().toLocaleDateString(),
  },
  {
    id: 4,
    name: "Tools",
    icon: WrenchIcon,
    createdAt: new Date().toLocaleDateString(),
    updatedAt: new Date().toLocaleDateString(),
  },
  {
    id: 5,
    name: "Furniture",
    icon: Armchair,
    createdAt: new Date().toLocaleDateString(),
    updatedAt: new Date().toLocaleDateString(),
  },
];
const { data } = useGetAllProductsQuery({ page: 0, size: 6 });
const products =
  computed(() => {
    return data?.value?.data;
  }) ?? [];
onMounted(() => {
  const el = cardRef.value as HTMLElement;

  createTimeline().add(el, {
    translateY: [-20, 0],
    opacity: [0.2, 1],
    duration: 800,
    delay: stagger(400),
    easing: "spring(1, 70, 10, 0)",
  });
});
</script>
<style lang=""></style>
