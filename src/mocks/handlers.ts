import { http, HttpResponse, delay } from "msw";
import { categories } from "./data/categories";
import { products } from "./data/products";
import { handleSort } from "@/utils/helpers";
import type { ProductItem, ProductListItem, SortParam } from "@/types";

export const handlers = [
  http.get("/api/categories", async () => {
    await delay(500);

    return HttpResponse.json({
      message: "Categories fetched successfully",
      data: categories,
    });
  }),
  http.get("/api/products", async ({ request }) => {
    const url = new URL(request.url);
    const queryPage = Number(url.searchParams.get("page")) || 1;
    const querySize = Number(url.searchParams.get("size")) || 10;
    const categories =
      url.searchParams.get("categories") || ([] as string | string[]);
    const minPrice = Number(url.searchParams.get("minPrice")) || 0;
    const maxPrice = Number(url.searchParams.get("maxPrice")) || 0;
    const rating = Number(url.searchParams.get("rating")) || 0;
    const distance = Number(url.searchParams.get("distance")) || 0;
    const leaseType = url.searchParams.get("leaseType") || "";
    const sort = url.searchParams.get("sort") || "";
    const search = url.searchParams.get("query") || "";
    const location = url.searchParams.get("location") || "";

    await delay(500);

    let filteredProducts = [...products] as ProductItem[] | ProductListItem[];

    if (categories && categories.length > 0) {
      filteredProducts = filteredProducts.filter((prod) =>
        categories.includes(prod.category),
      );
    }
    if (minPrice) {
      filteredProducts = filteredProducts.filter(
        (prod) => prod.price >= minPrice,
      );
    }
    if (maxPrice) {
      filteredProducts = filteredProducts.filter(
        (prod) => prod.price <= maxPrice,
      );
    }
    if (rating) {
      filteredProducts = filteredProducts.filter(
        (prod) => prod.rating >= rating,
      );
    }
    if (distance) {
      filteredProducts = filteredProducts.filter((prod) =>
        prod.distanceTo ? prod?.distanceTo <= distance : null,
      );
    }
    if (leaseType) {
      filteredProducts = filteredProducts.filter(
        (prod) => prod.leasingType == leaseType,
      );
    }
    if (sort && sort !== "") {
      filteredProducts = handleSort({
        items: filteredProducts,
        sortKey: sort as SortParam,
      });
    }

    if (location && location !== "") {
      const lowerSearch = location.toLowerCase();
      filteredProducts = filteredProducts.filter((prod) =>
        prod.location.toLowerCase().includes(lowerSearch),
      );
    }
    if (search && search !== "") {
      const lowerSearch = search.toLowerCase();
      filteredProducts = filteredProducts
        .filter(
          (prod) =>
            prod.name.toLowerCase().includes(lowerSearch) ||
            prod.category.toLowerCase().includes(lowerSearch),
        )
        .map(
          ({
            id,
            name,
            category,
            altImage,
            location,
            rating,
            distanceTo,
            status,
            price,
            leasingType,
            createdAt,
            updatedAt,
          }: ProductListItem) => ({
            id,
            name,
            category,
            altImage,
            location,
            rating,
            distanceTo,
            status,
            price,
            leasingType,
            createdAt,
            updatedAt,
          }),
        );
    }

    const sliceStart = (queryPage - 1) * querySize;
    const sliceEnd = sliceStart + querySize;
    const paginatedProducts = filteredProducts.slice(sliceStart, sliceEnd);
    const totalPages = Math.ceil(filteredProducts.length / querySize);

    return HttpResponse.json({
      message: "products fetched successfully",
      data: paginatedProducts,
      metaInfo: {
        pagination: {
          totalItems: filteredProducts.length,
          page: queryPage,
          itemsPerPage: querySize,
          totalPages,
        },
      },
    });
  }),

  http.get("/api/products/:id", async ({ params }) => {
    await delay(2500);

    const id = params.id;

    const product = products.find((p) => p.id == id);
    console.log("prod", product);

    if (!product) {
      return HttpResponse.json(
        { message: "Product not found" },
        { status: 404 },
      );
    }
    return HttpResponse.json({
      message: "product fetched successfully",
      data: product,
    });
  }),
];
