<template>
  <div>
    <DropdownMenu class="w-fit">
      <DropdownMenuTrigger as-child>
        <Button variant="ghost" size="default" class="hidden sm:flex w-fit">
          <Avatar class="h-10! w-10! rounded-full shadow border">
            <AvatarImage
              class="object-fit h-10! w-full!"
              :src="user?.profilePicture || ''"
            >
            </AvatarImage>
            <AvatarFallback
              class="bg-white text-green-900 flex items-center justify-between text-center"
            >
              <span class="block w-full text-center font-bold">{{
                getInitials(user?.full_name || "")
              }}</span>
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
      </DropdownMenuTrigger>
      <DropdownMenuContent class="w-72" align="start">
        <DropdownMenuGroup>
          <DropdownMenuItem
            @click="primaryAction"
            class="flex gap-2 items-center"
          >
            <IconWorld />
            {{ firstNav.text }}
          </DropdownMenuItem>
          <DropdownMenuItem
            @click="goToProfile"
            class="flex gap-2 items-center"
          >
            <UserCircle />
            <span> Profile </span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          @click="handleUserLogout"
          class="flex gap-2 items-center"
        >
          <LogOutIcon />
          <span> Log out </span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
</template>

<script setup lang="ts">
import { useCurrentUser } from "@/composables/auth/useCurrentUser";
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import AvatarImage from "./ui/avatar/AvatarImage.vue";
import Avatar from "./ui/avatar/Avatar.vue";
import { getInitials } from "@/utils";
import { useRoute, useRouter } from "vue-router";
import AvatarFallback from "./ui/avatar/AvatarFallback.vue";
import { useLogout } from "@/services/authService.ts";
import { LogOutIcon, UserCircle } from "@lucide/vue";
import { IconWorld } from "@tabler/icons-vue";

const route = useRoute();
const router = useRouter();

const firstNav = ref({
  text: route?.name == "landing" ? "Dashboard" : "Go to main site",
  url: route?.name == "landing" ? "/admin" : "/",
});
const primaryAction = () => {
  router.push(firstNav.value.url);
};
const goToProfile = () => {
  router.push("/profile");
};
const { mutate: logout } = useLogout();

const handleUserLogout = () => {
  logout(undefined, {
    onSuccess: () => {
      router.push("/");
    },
  });
};

const { user } = useCurrentUser();
</script>

<style scoped></style>
