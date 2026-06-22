import type { Component } from "vue";

export interface ApiResponse<T> {
  message: string;
  data: T;
  metaInfo?: {
    pagination?: {
      totalItems: number;
      page: number;
      itemsPerPage: number;
      totalPages: number;
    };
    [key: string]: any;
  };
}

export type StoreMutationOptions<TData = unknown, TError = unknown> = {
  onSuccess?: (data: TData) => void;
  onError?: (data: TError) => void;
  onSettled?: (data?: TData, error?: TError) => void;
};

export interface ICategoryItem {
  id: number;
  icon: Component;
  image?: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: number;
  name: string;
  icon: string;
  description: string;
  totalItems: number;
  createdAt: string;
  updatedAt: string;
}
export interface ProductItem {
  id: number | string;

  // Core info
  name: string;
  description: string; // full listing description
  category: string;
  tags?: string[]; // e.g. ["outdoor", "waterproof", "professional"]
  condition: "new" | "like-new" | "good" | "fair";
  includedItems?: {
    name: string;
    quantity?: number;
    note?: string; // e.g. "batteries not included", "carry case included"
  }[];

  // Media
  altImage: string; // thumbnail
  images?: string[]; // gallery of images

  // Pricing
  price: number;
  leasingType: string; // HOUR | DAY | WEEK | MONTH
  securityDeposit?: number; // refundable deposit amount
  currency?: string; // e.g. "RWF"

  // Availability
  status: string; // AVAILABLE | RENTED
  availableFrom?: string; // ISO date
  availableTo?: string; // ISO date — for fixed-window rentals
  minimumRentalPeriod?: number; // e.g. min 2 days
  maximumRentalPeriod?: number;

  // Location
  location: string;
  distanceTo?: number;
  coordinates?: {
    lat: number;
    lng: number;
  };
  deliveryAvailable?: boolean;
  deliveryFee?: number;

  // Lessor / owner
  lessor: {
    id: string;
    name: string;
    avatar?: string;
    phone?: string;
    rating: number;
    totalListings: number;
    memberSince: string; // ISO date
    responseRate?: number; // percentage e.g. 95
    responseTime?: string; // e.g. "within 1 hour"
  };
  isLessorVerified?: boolean;

  // Social proof
  rating: number;
  reviewCount?: number;
  reviews?: {
    id: string;
    reviewerName: string;
    reviewerAvatar?: string;
    rating: number;
    comment: string;
    createdAt: string;
  }[];

  // Policies
  cancellationPolicy?: "flexible" | "moderate" | "strict";
  rules?: string[]; // e.g. ["No smoking", "Handle with care"]

  // Meta
  viewCount?: number;
  isFeatured?: boolean;
  createdAt: string;
  updatedAt: string;
}

export type ProductListItem = Pick<
  ProductItem,
  | "id"
  | "name"
  | "category"
  | "altImage"
  | "location"
  | "rating"
  | "distanceTo"
  | "status"
  | "price"
  | "leasingType"
  | "createdAt"
  | "updatedAt"
>;

export type ProductsFlters = {
  minPrice: string | number | undefined;
  maxPrice: string | number | undefined;
  categories: string[];
  distance: string | undefined;
  rating: string | number | undefined;
};

export type SortField = string;
export type SortOrder = "asc" | "desc";
export type SortParam = `${SortField},${SortOrder}`;

export interface BaseQueryProps {
  page?: number;
  query?: string;
  size?: number;
  sort?: SortParam;
}

export interface Image {
  src: string;
  alt?: string;
  id?: number | string;
}

export interface LocalCartItem {
  product: {
    id: string | number;
    name: string;
    leaseType: string;
    status: string;
    securityDeposit: number;
    deliveryFee?: number;
    altImage: string;
  };
  itemPrice: number;
  itemQuantity: number;
  itemDelivery: number;
  currency: string;
  leaseStart: string | Date;
  leaseEnd: string | Date;
  itemCurrency?: string;
}

export interface ILogin {
  email: string;
  password: string;
}
export interface ISignup {
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  password: string;
}

export interface IUser {
  email: string;
  full_name: string;
  status: string;
  id: string | number;
  profilePicture?: string;
}
