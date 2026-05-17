import ProductsList from "@/components/ProductsList.vue";
import { mount } from "@vue/test-utils";
import { describe, it, expect } from "vitest";

describe("ProductList", () => {
  it("shows skeletons when loading", () => {
    const wrapper = mount(ProductsList, {
      props: {
        loading: true,
        products: [],
      },
    });
    expect(wrapper.find('[data-testid="product-skeleton"]').exists()).toBe(
      true,
    );
    expect(wrapper.findAll('[data-testid="product-skeleton"]').length).toBe(6);
  });

  it("Shows empty state when there are no products", () => {
    const wrapper = mount(ProductsList, {
      props: {
        loading: false,
        products: [],
        isEmpty: true,
      },
    });
    expect(wrapper.find('[data-testid="products-empty"]').exists()).toBe(true);
    expect(wrapper.text()).toContain("No products found");
  });
});
