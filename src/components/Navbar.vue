<template>
  <nav class="p-4 bg-white font-manrope shadow-xs rounde-sm">
    <div class="flex justify-between w-full sm:w-[80%] mx-auto">
      <ul class="flex gap-4 items-center">
        <li>
          <Logo />
        </li>
        <li
          v-for="(navlink, index) in navLinks"
          :key="index"
          class="font-semibold"
          v-if="!isMobile"
        >
          <a
            v-if="
              !navlink.isAuthRoute
                ? true
                : isAuthenticated && navlink.isAuthRoute
            "
            :href="navlink.href"
            >{{ navlink.title }}</a
          >
        </li>
      </ul>
      <div v-if="!isMobile" class="flex gap-4 items-cengter">
        <div class="relative">
          <span
            class="absolute -top-3 -right-3 bg-primary-900 text-white h-6 w-6 flex justify-center items-center rounded-full"
            >{{ cartCount }}</span
          >
          <button class="p-1" @click="goToCart"><ShoppingCart /></button>
        </div>
        <div v-if="!isAuthenticated" class="flex gap-3 items-center">
          <RouterLink to="auth" class="py-2 px-4 text-primary font-semibold"
            >Login</RouterLink
          >
          <RouterLink
            to="auth/signup"
            class="py-2 px-4 bg-primary font-semibold text-white rounded-md"
          >
            Signup
          </RouterLink>
        </div>

        <div v-if="isAuthenticated" class="flex gap-3 items-center">
          <button class="bg-secondary py-2 px-4 font-semibold rounded-md">
            List an Item
          </button>
          <button class="p-1"><Bell /></button>
          <Avatar
            src="https://www.shutterstock.com/shutterstock/photos/1865153395/display_1500/stock-photo-portrait-of-young-smiling-woman-looking-at-camera-with-crossed-arms-happy-girl-standing-in-1865153395.jpg"
            alt="user-avatar"
            fallback-text="UA"
          />
        </div>
      </div>
      <button v-if="isMobile" @click="handleShowMobileMenu">
        <Menu />
      </button>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { navLinks } from "../utils/constants";
import { Bell, Menu, ShoppingCart } from "@lucide/vue";
import Avatar from "./ui/Avatar.vue";
import Logo from "./Logo.vue";
import { useIsMobile } from "@/composables/isMobile";
import { computed } from "vue";
import { useCartStore } from "@/store/cartStore";
import { useRouter } from "vue-router";

type Props = {
  user?: {
    id: number | string;
    email: string;
    altImage?: string;
    name?: string;
    role?: string;
  };
  isAuthenticated: boolean;
};

const router = useRouter();
const { isAuthenticated } = defineProps<Props>();
const { isMobile } = useIsMobile();

const cartStore = useCartStore();

const cartCount = computed(() => cartStore.cartCount);
const goToCart = () => {
  router.push("/cart");
};

const handleShowMobileMenu = () => {
  console.log("mobile-menu-clicked");
};
</script>

<style scoped></style>
