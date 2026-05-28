import { api } from "@/lib/axios";
import type { ApiResponse, ProductItem } from "@/types";

export const productService = {
  async getAll(queryString: string) {
    const response = await api.get<ApiResponse<ProductItem[]>>(
      `/products?${queryString}`,
    );
    return response.data;
  },

  async getById(id: number | string) {
    const response = await api.get<ApiResponse<ProductItem>>(`/products/${id}`);
    return response.data.data;
  },
};
