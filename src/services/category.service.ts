import { api } from "@/lib/axios";
import type { ApiResponse, Category } from "@/types";

export const categoryService = {
  async getAll() {
    const response = await api.get<ApiResponse<Category[]>>("/categories");
    return response.data.data;
  },

  async getById(id: number) {
    const response = await api.get<ApiResponse<Category>>(`/categories/${id}`);
    return response.data.data;
  },
};
