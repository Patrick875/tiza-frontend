import type { ProductItem } from "@/types";
import { faker } from "@faker-js/faker";

const statuses = ["AVAILABLE", "RENTED"];
const leaseType = ["HOUR", "DAY", "WEEK", "MONTH"];

const names = ["Cameras", "Gaming", "Electronics", "Tools", "Furniture"];

export const products: ProductItem[] = Array.from({ length: 80 }).map((_) => ({
  id: faker.string.uuid(),
  name: faker.commerce.productName(),
  // category: names[index % names.length],
  category: faker.helpers.arrayElement(names),
  altImage: faker.image.url(),
  location: faker.location.city(),
  rating: faker.number.int({ min: 1, max: 5 }),
  distanceTo: faker.number.int({ min: 1, max: 15 }),
  status: statuses[faker.number.int({ min: 0, max: 1 })].toLowerCase(),
  price: faker.number.int({ min: 100, max: 9000 }),
  leasingType: leaseType[faker.number.int({ min: 0, max: 1 })],
  createdAt: faker.date.recent().toISOString(),
  updatedAt: faker.date.recent().toISOString(),
}));
