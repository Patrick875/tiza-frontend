import {
  addToCartLocal,
  clearCartLocal,
  getCartItemsLocal,
  removeFromCartLocal,
} from "@/services/cart.service";
import type { LocalCartItem, StoreMutationOptions } from "@/types";
import { defineStore } from "pinia";

const existingItems = getCartItemsLocal() || [];

export const useCartStore = defineStore("cartStore", {
  state: () => ({
    items: existingItems as LocalCartItem[],
  }),
  actions: {
    addToCart(
      item: LocalCartItem,
      options?: StoreMutationOptions<LocalCartItem[], unknown>,
    ) {
      let data: LocalCartItem[] | undefined;
      let error: unknown;
      try {
        const currentItems = addToCartLocal(item);
        this.items = [...currentItems] as LocalCartItem[];
        data = this.items;
        options?.onSuccess?.(data);
      } catch (err) {
        error = err;
        options?.onError?.(err);
      } finally {
        options?.onSettled?.(data, error);
      }
    },
    removeFromCart(
      item: LocalCartItem,
      options?: StoreMutationOptions<LocalCartItem[], unknown>,
    ) {
      let data: LocalCartItem[] | undefined;
      let error: unknown;
      try {
        const currentItems = removeFromCartLocal(item);
        this.items = [...currentItems] as LocalCartItem[];
        data = this.items;
        options?.onSuccess?.(data);
      } catch (err) {
        error = err;
        options?.onError?.(err);
      } finally {
        options?.onSettled?.(data, error);
      }
    },
    clearCart(options?: StoreMutationOptions<LocalCartItem[], unknown>) {
      let data: LocalCartItem[] | undefined;
      let error: unknown;
      try {
        clearCartLocal();
        this.items = [];
        data = this.items;
      } catch (err) {
        error = err;
        options?.onError?.(err);
      } finally {
        options?.onSettled?.(data, error);
      }
    },
  },
  getters: {
    getCartItems: (state) => state.items || [],
    cartCount: (state) => state.items.length,
  },
});
