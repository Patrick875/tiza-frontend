<template>
  <div
    v-if="isLoading || !user"
    class="h-screen w-screen flex justify-center items-center"
  >
    loading...
  </div>
  <div v-else class="h-screen w-screen">
    <SidebarProvider
      :style="{
        '--sidebar-width': 'calc(var(--spacing) * 72)',
        '--header-height': 'calc(var(--spacing) * 12)',
      }"
    >
      <AppSidebar variant="inset" :user="user" :nav-items="filteredList" />
      <SidebarInset>
        <SiteHeader />
        <div class="flex flex-1 flex-col">
          <RouterView />
        </div>
      </SidebarInset>
    </SidebarProvider>
  </div>
</template>

<script setup lang="ts">
import AppSidebar from "@/components/AppSidebar.vue";
import SiteHeader from "@/components/SiteHeader.vue";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { useCurrentUser } from "@/composables/auth/useCurrentUser";
import { navList } from "@/config/navigation";
import { useAuthStore } from "@/store/auth";
import { computed, onMounted } from "vue";
import { jwtDecode } from "jwt-decode";

const { user, isLoading, ensureSession } = useCurrentUser();
const authstore = useAuthStore();
const accessToken = computed(() => authstore.accessToken);

const decoded: any = jwtDecode(accessToken.value as string);
const userRoles = decoded?.roles as string[];

const filteredList = navList.filter((nav) => {
  return userRoles.every(
    (role) =>
      nav.access.some((acc) => acc == role) ||
      nav.access.some((acc) => acc == "all"),
  );
});

onMounted(() => {
  void ensureSession();
});
</script>
