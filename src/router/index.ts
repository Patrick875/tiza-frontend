import { createRouter, createWebHistory } from "vue-router";
import LandingPage from "../components/views/LandingPage.vue";
import PublicLayout from "@/components/layouts/PublicLayout.vue";
import ListingDetails from "@/components/views/ListingDetails.vue";
import ListingsPage from "@/components/views/ListingsPage.vue";
import CheckoutPage from "@/components/views/CheckoutPage.vue";
import CartPage from "@/components/views/CartPage.vue";
import Login from "@/components/views/Login.vue";
import Signup from "@/components/views/Signup.vue";
import ForgotPassword from "@/components/views/ForgotPassword.vue";

import VerifyEmail from "@/components/views/VerifyEmail.vue";
import AuthLayout from "@/components/layouts/AuthLayout.vue";
import ResetPassword from "@/components/views/ResetPassword.vue";
import Dashboard from "@/components/views/admin/Dashboard.vue";
import { useAuthStore } from "@/store/auth.ts";
import AdminLayout from "@/components/layouts/AdminLayout.vue";
import MyCart from "@/components/views/MyCart.vue";
import Messaging from "@/components/views/Messaging.vue";
import Rentals from "@/components/views/pages/Rentals.vue";
import MyListings from "@/components/views/pages/MyListings.vue";
import MyProfile from "@/components/views/pages/MyProfile.vue";
import MyEarnings from "@/components/views/pages/MyEarnings.vue";
import ReturnsAndDisputes from "@/components/views/pages/ReturnsAndDisputes.vue";
import Settings from "@/components/views/pages/Settings.vue";
import ReportsAndAnalytics from "@/components/views/pages/ReportsAndAnalytics.vue";
import UserManagment from "@/components/views/pages/UserManagment.vue";
import ListingManagment from "@/components/views/pages/ListingManagment.vue";
import BookingsAndOrders from "@/components/views/pages/BookingsAndOrders.vue";
import DisputesAndIssues from "@/components/views/pages/DisputesAndIssues.vue";
import Payments from "@/components/views/pages/Payments.vue";
import Transactions from "@/components/views/pages/Transactions.vue";
import NewProfile from "@/components/views/pages/NewProfile.vue";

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
  {
    path: "/auth",
    name: "auth",
    component: AuthLayout,
    children: [
      {
        path: "",
        name: "login",
        component: Login,
      },
      {
        path: "signup",
        name: "signup",
        component: Signup,
      },
      {
        path: "forgot-password",
        name: "forgotPassword",
        component: ForgotPassword,
      },
      {
        path: "reset-password",
        name: "resetPassword",
        component: ResetPassword,
      },
    ],
  },
  {
    path: "/auth/verify",
    name: "email_verify",
    component: VerifyEmail,
  },
  {
    path: "/admin",
    name: "adminDashboard",
    component: AdminLayout,
    children: [
      {
        path: "",
        component: Dashboard,
        name: "analytics",
      },
      {
        path: "rentals",
        component: Rentals,
        name: "my-rentals",
      },
      {
        path: "listings",
        component: MyListings,
        name: "my-listings",
      },
      {
        path: "mycart",
        component: MyCart,
        name: "my-cart",
      },
      {
        path: "earnings",
        component: MyEarnings,
        name: "my-earnings",
      },
      {
        path: "returns-and-disputes",
        component: ReturnsAndDisputes,
        name: "returns-and-disputes",
      },
      {
        path: "settings",
        component: Settings,
        name: "settings",
      },
      {
        path: "reports",
        component: ReportsAndAnalytics,
        name: "reports",
      },
      {
        path: "users",
        component: UserManagment,
        name: "user-managment",
      },
      {
        path: "all-listings",
        component: ListingManagment,
        name: "all-listings",
      },
      {
        path: "bookings",
        component: BookingsAndOrders,
        name: "all-bookings",
      },
      {
        path: "disputes",
        component: DisputesAndIssues,
        name: "all-disputes",
      },
      {
        path: "payments",
        component: Payments,
        name: "all-payments",
      },
      {
        path: "transactions",
        component: Transactions,
        name: "transactions",
      },
      {
        path: "messaging",
        component: Messaging,
        name: "messaging",
      },
    ],
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: "/profile",
    component: MyProfile,
    name: "my-profile",
  },
  {
    path: "/profile/create",
    component: NewProfile,
    name: "new-profile",
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth) {
    try {
      await authStore.ensureSession();
    } catch {
      return {
        name: "login",
        query: { redirect: to.fullPath },
      };
    }
    if (!authStore.user) {
      return {
        name: "login",
        query: { redirect: to.fullPath },
      };
    }
  }
});

export { router };
