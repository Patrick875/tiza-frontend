<script lang="ts"></script>

<script setup lang="ts">
import AppSidebar from "@/components/AppSidebar.vue";
import SiteHeader from "@/components/SiteHeader.vue";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { useCurrentUser } from "@/composables/auth/useCurrentUser";
import { navList } from "@/config/navigation";

const { user } = useCurrentUser();
</script>

<template>
  <SidebarProvider
    :style="{
      '--sidebar-width': 'calc(var(--spacing) * 72)',
      '--header-height': 'calc(var(--spacing) * 12)',
    }"
  >
    <AppSidebar v-if="user" variant="inset" :user="user" :nav-items="navList" />
    <SidebarInset>
      <SiteHeader />
      <div class="flex flex-1 flex-col"></div>
    </SidebarInset>
  </SidebarProvider>
</template>
