<template>
  <footer
    class="w-full bg-white min-h-[40vh] py-16 sm:py-6 flex flex-col justify-end border-t border-gray-200"
  >
    <div class="md:w-[90%] mx-auto">
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div class="space-y-2 sm:space-y-4 p-2">
          <Logo />
          <p class="text-gray-600 sm:text-base text-sm mt-3 sm:mt-0">
            Connection neighbors through the power of sharing. Better for your
            wallet, better for the planet
          </p>
          <div class="flex gap-4 items-center"></div>
        </div>
        <div class="p-2">
          <p class="font-semibold text-lg pb-6">Marketplace</p>
          <ul class="space-y-3 font-light text-sm">
            <li>
              <a href="/categories"> Browse categories </a>
            </li>
            <li>
              <a href="/popular"> Popular Near you </a>
            </li>
            <li>
              <a href="/"> Newly Listed </a>
            </li>
            <li>
              <a href="/"> Trust & safety </a>
            </li>
          </ul>
        </div>
        <div class="p-2">
          <p class="font-semibold text-lg pb-6">Support</p>
          <ul class="space-y-3 font-light text-sm">
            <li>
              <a href="/categories"> Support center </a>
            </li>
            <li>
              <a href="/popular"> How it works </a>
            </li>
            <li>
              <a href="/"> Insurance & Safety </a>
            </li>
            <li>
              <a href="/"> Terms of service </a>
            </li>
          </ul>
        </div>
        <div class="p-2">
          <p class="font-semibold text-lg pb-4">Newsletter</p>
          <div class="space-y-4">
            <p class="font-light text-sm">
              Get the latest updates and rental tips from Tiza.
            </p>
            <div class="flex gap-3 items-center">
              <div
                class="flex-1 outline outline-gray-400 focus:ring-1.5 focus:ouline focus:outline-primary focus:ring-[#0D9488] rounded-sm h-8"
              >
                <input
                  placeholder="email address"
                  v-model="email"
                  class="ml-3 block w-full h-full outline-none border-none placeholder:text-sm placeholder:text-gray-300 text-gray-500 text-sm"
                />
              </div>
              <button
                @click="handleSubscribe"
                type="button"
                class="text-white bg-[#0D9488] rounded-md p-2"
              >
                <SendHorizonal class="text-sm" :size="20" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script lang="ts" setup>
import { SendHorizonal, Share, Share2 } from "@lucide/vue";
import Logo from "./Logo.vue";
import { ref } from "vue";

const email = ref<string>("");
const handleSubscribe = () => {
  console.log(email.value);
};
</script>

<style scoped></style>
