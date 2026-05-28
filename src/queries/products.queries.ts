import { productService } from "@/services/products.service";
import type { BaseQueryProps, SortParam } from "@/types";
import { useQuery } from "@tanstack/vue-query";
import { computed, toValue, type MaybeRefOrGetter } from "vue";

export interface ProductQueryProps extends BaseQueryProps {
  minPrice?: string | number;
  maxPrice?: string | number;
  categories?: string;
  distance?: string | number;
  leaseType?: string;
  rating?: string | number;
  location?: string;
  sort?: SortParam;
}

export const productsKeys = {
  all: ["products"] as const,
  detail: (id: number | string) => ["products", id] as const,
};

export function useGetAllProductsQuery(
  queryParams: MaybeRefOrGetter<ProductQueryProps>,
) {
  const query = computed(() => {
    const params = toValue(queryParams);
    return new URLSearchParams(
      Object.entries(params)
        .filter(([_, value]) => value !== undefined && value !== "")
        .map(([key, value]) => [key, String(value)]),
    ).toString();
  });

  return useQuery({
    queryKey: computed(() => [productsKeys.all, query.value]),
    queryFn: () => productService.getAll(query.value),
    staleTime: 0,
    gcTime: 0,
  });
}
export function useGetProductByIdQuery(id: number | string) {
  return useQuery({
    queryKey: productsKeys.detail(id),
    queryFn: () => productService.getById(id),
    enabled: !!id,
    staleTime: 0,
  });
}
