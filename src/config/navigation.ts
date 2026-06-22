import type { Component } from "vue";
import {
  IconDashboard,
  IconHome,
  IconList,
  IconShoppingCart,
  IconUser,
  IconCoin,
  IconAlertTriangle,
  IconSettings,
  IconChartBar,
  IconUsers,
  IconBuildingStore,
  IconCalendarEvent,
  IconScale,
  IconCreditCard,
  IconReceipt,
  IconMail,
} from "@tabler/icons-vue";

export type UserRole = "admin" | "renter" | "lessor" | "all";

export interface NavItem {
  title: string;
  url: string;
  to: { name: string };
  icon?: Component;
  isBottomNav?: boolean;
  access: UserRole[];
}

export const navList: NavItem[] = [
  {
    title: "Dashboard",
    url: "/admin",
    to: { name: "admin-dashboard" },
    icon: IconDashboard,
    access: ["admin", "renter", "lessor", "all"],
  },

  {
    title: "My Rentals",
    url: "/admin/rentals",
    to: { name: "my-rentals" },
    icon: IconHome,
    access: ["renter"],
  },

  {
    title: "My Listings",
    url: "/admin/listings",
    to: { name: "my-listings" },
    icon: IconList,
    access: ["lessor"],
  },

  {
    title: "Cart",
    url: "/admin/mycart",
    to: { name: "my-cart" },
    icon: IconShoppingCart,
    access: ["renter"],
  },

  {
    title: "Profile",
    url: "/admin/profile",
    to: { name: "my-profile" },
    icon: IconUser,
    access: ["all"],
    isBottomNav: true,
  },

  {
    title: "Earnings",
    url: "/admin/earnings",
    to: { name: "my-earnings" },
    icon: IconCoin,
    access: ["lessor"],
  },

  {
    title: "Returns & Disputes",
    url: "/admin/returns-and-disputes",
    to: { name: "returns-and-disputes" },
    icon: IconAlertTriangle,
    access: ["renter", "lessor"],
  },

  {
    title: "Users",
    url: "/admin/users",
    to: { name: "user-managment" },
    icon: IconUsers,
    access: ["admin"],
  },

  {
    title: "All Listings",
    url: "/admin/all-listings",
    to: { name: "all-listings" },
    icon: IconBuildingStore,
    access: ["admin"],
  },

  {
    title: "Bookings",
    url: "/admin/bookings",
    to: { name: "all-bookings" },
    icon: IconCalendarEvent,
    access: ["admin"],
  },

  {
    title: "Disputes",
    url: "/admin/disputes",
    to: { name: "all-disputes" },
    icon: IconScale,
    access: ["admin"],
  },

  {
    title: "Payments",
    url: "/admin/payments",
    to: { name: "all-payments" },
    icon: IconCreditCard,
    access: ["admin"],
  },

  {
    title: "Transactions",
    url: "/admin/transactions",
    to: { name: "transactions" },
    icon: IconReceipt,
    access: ["admin", "renter", "lessor"],
  },

  {
    title: "Messaging",
    url: "/admin/messaging",
    to: { name: "messaging" },
    icon: IconMail,
    access: ["admin", "renter", "lessor"],
  },
  {
    title: "Reports",
    url: "/admin/reports",
    to: { name: "reports" },
    icon: IconChartBar,
    access: ["admin"],
  },
  {
    title: "Settings",
    url: "/admin/settings",
    to: { name: "settings" },
    icon: IconSettings,
    access: ["admin", "renter", "lessor"],
  },
];
