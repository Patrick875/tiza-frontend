import { faker } from "@faker-js/faker";
import {
  CameraIcon,
  Gamepad2Icon,
  PcCase,
  WrenchIcon,
  Armchair,
} from "@lucide/vue";
import type { Component } from "vue";

export interface CategoryItem {
  id: number;
  name: string;
  icon: Component;
  description: string;
  totalItems: number;
  createdAt: string;
  updatedAt: string;
}

const icons = [CameraIcon, Gamepad2Icon, PcCase, WrenchIcon, Armchair];

const names = ["Cameras", "Gaming", "Electronics", "Tools", "Furniture"];

export const categories: CategoryItem[] = names.map((name, index) => ({
  id: index + 1,
  name,
  icon: icons[index],
  description: faker.commerce.productDescription(),
  totalItems: faker.number.int({ min: 20, max: 300 }),
  createdAt: faker.date.past().toISOString(),
  updatedAt: faker.date.recent().toISOString(),
}));
