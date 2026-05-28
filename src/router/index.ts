import { createRouter, createWebHistory } from "vue-router";
import LandingPage from "../components/views/LandingPage.vue";
import PublicLayout from "@/components/layouts/PublicLayout.vue";
import ListingDetails from "@/components/views/ListingDetails.vue";
import ListingsPage from "@/components/views/ListingsPage.vue";
import CheckoutPage from "@/components/views/CheckoutPage.vue";
import CartPage from "@/components/views/CartPage.vue";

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
        path: "listings",
        name: "explore",
        component: ListingsPage,
      },
      {
        path: "checkout",
        name: "checkout",
        component: CheckoutPage,
      },
      {
        path: "cart",
        name: "cart",
        component: CartPage,
      },
      {
        path: "listings/:listingId",
        name: "listing-details",
        component: ListingDetails,
      },
    ],
  },
];
export const router = createRouter({
  history: createWebHistory(),
  routes,
});
