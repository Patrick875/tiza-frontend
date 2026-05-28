import type { LocalCartItem, StoreMutationOptions } from "@/types";
import { defineStore } from "pinia";

export const useCheckoutStore = defineStore("checkoutStore", {
  state: () => ({
    items: [] as LocalCartItem[],
  }),
  actions: {
    setCheckoutItems(
      items: LocalCartItem[],
      options?: StoreMutationOptions<LocalCartItem[], unknown>,
    ) {
      let data: LocalCartItem[] | undefined;
      let error: unknown;
      try {
        this.items = items;
        data = this.items;
        options?.onSuccess?.(data);
      } catch (err) {
        error = err;
        options?.onError?.(error);
      } finally {
        options?.onSettled?.(data, error);
      }
    },
    clearCheckoutItems(
      options?: StoreMutationOptions<LocalCartItem[], unknown>,
    ) {
      let data: LocalCartItem[] | undefined;
      let error: unknown;
      try {
        this.items = [];
        data = this.items;
        options?.onSuccess?.(data);
      } catch (err) {
        error = err;
        options?.onError?.(error);
      } finally {
        options?.onSettled?.(data, error);
      }
    },
    removeItem(
      item: LocalCartItem,
      options?: StoreMutationOptions<LocalCartItem[], unknown>,
    ) {
      let data: LocalCartItem[] | undefined;
      let error: unknown;
      try {
        const currentItems = this.items.filter(
          (checkoutItem) => checkoutItem.product.id !== item.product.id,
        );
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
  },
  getters: {
    checkoutItems: (state) => state.items,
    checkoutCount: (state) => state.items.length,
  },
});
