<template>
  <header
    class="flex shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)"
  >
    <div class="py-2.5 flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
      <SidebarTrigger class="-ml-1" />
      <Separator
        orientation="vertical"
        class="mx-2 data-[orientation=vertical]:h-4"
      />
      <h1 class="text-base font-medium capitalize">{{ routeName }}</h1>
      <div class="ml-auto flex items-center gap-2">
        <Button
          variant="ghost"
          class="rounded-full border border-emerald-500 bg-linear-90 from-emerald-100/40 to-emerald-50"
          @click="goToSite"
        >
          Browse site
        </Button>
        <Button variant="ghost" size="default" class="hidden sm:flex">
          <IconBell color="#000" :size="32" />
          Notifications
        </Button>
        <NavUserDropdown />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { IconBell } from "@tabler/icons-vue";
import { useRoute, useRouter } from "vue-router";
import { computed } from "vue";
import NavUserDropdown from "./NavUserDropdown.vue";

const route = useRoute();
const router = useRouter();
const routeName = computed(() => route.name);
const goToSite = () => [router.push("/")];
</script>
