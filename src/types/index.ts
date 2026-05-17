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
  name: string;
  altImage: string;
  location: string;
  rating: number;
  status: string;
  price: number;
  category: string;
  leasingType: string;
  isLessorVerified?: boolean;
  distanceTo?: number;
  createdAt: string;
  updatedAt: string;
}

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
