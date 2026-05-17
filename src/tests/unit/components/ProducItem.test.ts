import { mount } from "@vue/test-utils";
import { describe, it, expect } from "vitest";
import ProductItem from "@/components/ProductItem.vue";

const product = {
  id: 1,
  name: "Modern Apartment",
  price: 500,
  rating: 4.8,
  distanceTo: 3,
  category: "Cameras",
  leasingType: "MONTH",
  altImage: "/images/apartment.jpg",
  location: "New York, USA",
  status: "Available",
  isLessorVerified: true,
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};
const product2 = {
  id: 1,
  name: "Modern Apartment",
  price: 500,
  rating: 4.8,
  distanceTo: 3,
  category: "Cameras",
  leasingType: "MONTH",
  altImage: "/images/apartment.jpg",
  location: "New York, USA",
  status: "Available",
  isLessorVerified: false,
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

describe("ProductItem", () => {
  it("renders product information", () => {
    const wrapper = mount(ProductItem, {
      props: {
        product,
      },
    });
    expect(wrapper.text()).toContain("Modern Apartment");
    expect(wrapper.text()).toContain("500");
    expect(wrapper.text()).toContain("Available");
    expect(wrapper.text()).toContain("3 km");
    // expect(wrapper.text()).toContain("month");
    expect(wrapper.text()).toContain("VERIFIED LESSOR");
    expect(wrapper.text()).toContain("View details");
  });
  it("does not render verified lessor when isLessorVerified is false", () => {
    const wrapper = mount(ProductItem, {
      props: {
        product: product2,
      },
    });
    expect(wrapper.text()).not.toContain("Verified lessor");
  });
  it("does not render distanceTo when not provided", () => {
    const wrapper = mount(ProductItem, {
      props: {
        product: {
          ...product,
          distanceTo: undefined,
        },
      },
    });
    expect(wrapper.text()).not.toContain("3 km");
    expect(wrapper.find('[data-testid="product-distance"]').exists()).toBe(
      false,
    );
  });
  it("renders product image", () => {
    const wrapper = mount(ProductItem, {
      props: {
        product,
      },
    });

    const image = wrapper.get("img");

    expect(image.attributes("src")).toBe("/images/apartment.jpg");
    expect(image.attributes("alt")).toBe("Modern Apartment");
  });
});
