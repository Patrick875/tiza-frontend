import type { LocalCartItem } from "@/types";
import { isValidJSON } from "@/utils";
import { toast } from "vue-sonner";

export function getCartItemsLocal(): any[] {
  try {
    const localCart = localStorage.getItem("cartItems") || "";
    const exists = isValidJSON(localCart);
    if (!exists) {
      return [];
    }
    const parsedValue = JSON.parse(localCart);
    return parsedValue && Array.isArray(parsedValue) ? parsedValue : [];
  } catch (error) {
    console.log("error clearing item from cart");
    return [];
  }
}

export function addToCartLocal(item: LocalCartItem): LocalCartItem[] {
  try {
    const localCart = localStorage.getItem("cartItems") || "";
    const exists = isValidJSON(localCart);
    let currentCartItems = exists
      ? (JSON.parse(localCart) as LocalCartItem[])
      : ([] as LocalCartItem[]);

    if (!Array.isArray(currentCartItems)) {
      console.log("cart-items in storage is not array");
      return [];
    }

    const itemExistsOnCard = currentCartItems.some(
      (cartItem) => cartItem.product.id == item.product.id,
    );

    //updating the existing item

    currentCartItems = itemExistsOnCard
      ? currentCartItems.map((cartItem) =>
          cartItem.product.id == item.product.id
            ? {
                ...cartItem,
                itemDelivery: item.itemDelivery,
                itemQuantity: item.itemQuantity,
                leaseStart: item.leaseStart,
                leaseEnd: item.leaseEnd,
              }
            : cartItem,
        )
      : [...currentCartItems, item];

    const updatedCart = exists
      ? JSON.stringify(currentCartItems)
      : JSON.stringify([item]);
    localStorage.setItem("cartItems", updatedCart);

    toast.success("Item added successfuly");
    return currentCartItems;
  } catch (error) {
    console.log("error-adding-to-cart", error);
    toast.error("Error adding item to cart");
    return [];
  }
}

export function removeFromCartLocal(item: LocalCartItem): LocalCartItem[] {
  try {
    const localCart = localStorage.getItem("cartItems") || "";
    const exists = isValidJSON(localCart);
    if (!exists) {
      return [];
    }
    let currentCartItems = JSON.parse(localCart) as LocalCartItem[];

    if (!Array.isArray(currentCartItems)) {
      console.log("cart-items in storage is not array");
      return [];
    }

    const itemExistsOnCard = currentCartItems.some(
      (cartItem) => cartItem.product.id == item.product.id,
    );
    if (!itemExistsOnCard) {
      return [];
    }
    currentCartItems = currentCartItems.filter(
      (cartItem) => cartItem.product.id !== item.product.id,
    );
    const updatedCart = JSON.stringify(currentCartItems);
    localStorage.setItem("cartItems", updatedCart);
    toast.success("Cart item removed successfuly");
    return currentCartItems;
  } catch (error) {
    console.log("error removing item from cart", error);
    toast.error("Error removing item from cart");
    return [];
  }
}

export function clearCartLocal() {
  try {
    const localCart = localStorage.getItem("cartItems") || "";
    const exists = isValidJSON(localCart);
    if (!exists) {
      return;
    }
    const updatedCart = JSON.stringify([]);
    localStorage.setItem("cartItems", updatedCart);
    toast.success("Cart cleared successfuly");
  } catch (error) {
    toast.error("Error clearing cart");
    console.log("error clearing item from cart", error);
  }
}
