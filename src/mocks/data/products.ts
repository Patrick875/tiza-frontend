import type { ProductItem } from "@/types";
import { faker } from "@faker-js/faker";

faker.seed(12345);

const statuses = ["AVAILABLE", "RENTED"];
// const leaseType = ["HOUR", "DAY", "WEEK", "MONTH"];
const leaseType = ["HOUR", "DAY"];

const names = ["Cameras", "Gaming", "Electronics", "Tools", "Furniture"];

export const products: ProductItem[] = Array.from({ length: 80 }).map((_) => ({
  id: faker.string.uuid(),
  name: faker.commerce.productName(),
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
  description: faker.commerce.productDescription(),
  tags: faker.helpers.arrayElements(
    ["outdoor", "professional", "fragile", "heavy-duty", "portable"],
    2,
  ),
  condition: faker.helpers.arrayElement(["new", "like-new", "good", "fair"]),
  includedItems: faker.helpers.arrayElements(
    [
      { name: "Carry case", quantity: 1 },
      { name: "Charger", quantity: 1, note: "original charger" },
      { name: "Memory card", quantity: faker.number.int({ min: 1, max: 4 }) },
      { name: "Batteries", quantity: faker.number.int({ min: 2, max: 8 }) },
      { name: "User manual", quantity: 1 },
      { name: "Cleaning kit", quantity: 1 },
      { name: "Tripod", quantity: 1 },
      { name: "Remote control", quantity: 1 },
      { name: "Cable set", quantity: 1, note: "HDMI and USB-C" },
      { name: "Lens filter", quantity: faker.number.int({ min: 1, max: 3 }) },
      { name: "Carrying strap", quantity: 1 },
      { name: "Protective cover", quantity: 1 },
    ],
    { min: 1, max: 5 },
  ),

  images: Array.from({ length: 4 }, () => faker.image.url()),
  securityDeposit: faker.number.int({ min: 500, max: 5000 }),
  currency: "RWF",

  availableFrom: faker.date.soon().toISOString(),
  minimumRentalPeriod: faker.number.int({ min: 1, max: 3 }),
  deliveryAvailable: faker.datatype.boolean(),
  deliveryFee: faker.number.int({ min: 500, max: 3000 }),
  coordinates: {
    lat: faker.location.latitude({ min: -2.0, max: -1.5 }), // Kigali range
    lng: faker.location.longitude({ min: 29.9, max: 30.2 }),
  },

  lessor: {
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    avatar: faker.image.avatar(),
    rating: faker.number.float({ min: 3, max: 5, fractionDigits: 1 }),
    totalListings: faker.number.int({ min: 1, max: 30 }),
    memberSince: faker.date.past({ years: 3 }).toISOString(),
    responseRate: faker.number.int({ min: 70, max: 100 }),
    responseTime: faker.helpers.arrayElement([
      "within 1 hour",
      "within a few hours",
      "within a day",
    ]),
  },

  reviewCount: faker.number.int({ min: 0, max: 50 }),
  reviews: Array.from({ length: 3 }, () => ({
    id: faker.string.uuid(),
    reviewerName: faker.person.fullName(),
    reviewerAvatar: faker.image.avatar(),
    rating: faker.number.int({ min: 3, max: 5 }),
    comment: faker.lorem.sentences(2),
    createdAt: faker.date.recent().toISOString(),
  })),

  cancellationPolicy: faker.helpers.arrayElement([
    "flexible",
    "moderate",
    "strict",
  ]),
  rules: faker.helpers.arrayElements(
    [
      "Handle with care",
      "No smoking near item",
      "Return clean",
      "Outdoor use only",
    ],
    2,
  ),

  viewCount: faker.number.int({ min: 10, max: 500 }),
  isFeatured: faker.datatype.boolean(),
}));
