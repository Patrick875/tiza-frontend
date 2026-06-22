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
        <Button variant="ghost" size="default" class="hidden sm:flex">
          <IconBell color="#000" :size="32" />
          Notifications
        </Button>
        <Button variant="ghost" size="default" class="hidden sm:flex w-fit">
          <Avatar class="h-20 w-20 rounded-full shadow border">
            <AvatarImage
              class="object-fit h-20 w-full"
              :src="user?.profilePicture || ''"
            >
            </AvatarImage>
            <AvatarFallback
              class="bg-gray-400 text-sky-500 flex items-center justify-between text-center"
            >
              <span>{{ getInitials(user?.full_name || "") }}</span>
            </AvatarFallback>
          </Avatar>
          <div class="text-start">
            <p class="text-black text-base">
              {{ user?.full_name }}
            </p>
            <p class="text-gray-400 text-xs">
              {{ user?.email }}
            </p>
          </div>
        </Button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { IconBell } from "@tabler/icons-vue";
import Avatar from "./ui/Avatar.vue";
import AvatarImage from "./ui/avatar/AvatarImage.vue";
import AvatarFallback from "./ui/avatar/AvatarFallback.vue";
import { useCurrentUser } from "@/composables/auth/useCurrentUser";
import { getInitials } from "@/utils/index.ts";
import { useRoute } from "vue-router";
import { computed } from "vue";

const { user } = useCurrentUser();
const route = useRoute();
const routeName = computed(() => route.name);
</script>
