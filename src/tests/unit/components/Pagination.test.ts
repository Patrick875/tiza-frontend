import { describe, it, expect, vi } from "vitest";
import { mount } from "@vue/test-utils";
import Pagination from "@/components/Pagination.vue";

describe("Pagination", () => {
  it("renders default pagination without size change options ", () => {
    const wrapper = mount(Pagination, {
      props: {
        totalPages: 1,
        totalItems: 10,
        currentPage: 1,
        itemsPerPage: 10,
        handleItemsPerPageChange: vi.fn(),
        showPageSize: false,
      },
    });
    expect(wrapper.text()).toContain("Showing page 1 of 1");
    expect(wrapper.find("select").exists()).toBe(false);
  });
});
