import { createRouter, createWebHistory } from "vue-router";
import LandingPage from "../components/views/LandingPage.vue";
import Explore from "@/components/views/Explore.vue";
import PublicLayout from "@/components/layouts/PublicLayout.vue";

const routes = [
  {
    path: "",
    name: "",
    component: PublicLayout,
    children: [
      {
        path: "",
        name: "landing",
        component: LandingPage,
      },
      {
        path: "/explore",
        name: "explore",
        component: Explore,
      },
    ],
  },
];
export const router = createRouter({
  history: createWebHistory(),
  routes,
});
