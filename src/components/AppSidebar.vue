<template>
  <Sidebar collapsible="offcanvas">
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            as-child
            class="data-[slot=sidebar-menu-button]:!p-1.5"
          >
            <a href="#">
              <Logo />
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
    <SidebarContent>
      <NavMain :items="topNavs" />
      <NavSecondary :items="bottomNavs" class="mt-auto" />
    </SidebarContent>
    <SidebarFooter>
      <NavUser :user="props.user" :onLogout="logoutLocal" />
    </SidebarFooter>
  </Sidebar>
</template>

<script setup lang="ts">
import NavMain from "@/components/NavMain.vue";
import NavSecondary from "@/components/NavSecondary.vue";
import NavUser from "@/components/NavUser.vue";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Logo from "./Logo.vue";
import type { IUser } from "@/types/index.ts";
import type { NavItem } from "@/config/navigation.ts";
import { useAuthStore } from "@/store/auth.ts";

interface Props {
  user: IUser;
  navItems: NavItem[];
}
const props = defineProps<Props>();
const topNavs = props?.navItems?.filter((item) => !item.isBottomNav);
const bottomNavs = props?.navItems?.filter((item) => item.isBottomNav);
const { logoutLocal } = useAuthStore();
</script>
