import { HttpError } from "@react-workshop/http-client";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { getCategories, getProducts } from "./api";
import { server } from "./test/msw-server";

const productsUrl = "https://dummyjson.com/c/abbb-80dc-4582-8e14";
const categoriesUrl = "https://dummyjson.com/c/796e-8dd2-4c34-8a9c";

describe("api layer", () => {
  it("returns products on success", async () => {
    server.use(
      http.get(productsUrl, () => {
        return HttpResponse.json({
          total: 1,
          products: [{ id: 1, name: "Alpha", price: 100 }],
        });
      }),
    );

    const response = await getProducts();

    expect(response.products).toHaveLength(1);
    expect(response.products?.[0]?.name).toBe("Alpha");
  });

  it("throws normalized error on failure", async () => {
    server.use(
      http.get(productsUrl, () => HttpResponse.json({ message: "failed" }, { status: 500 })),
    );

    await expect(getProducts()).rejects.toBeInstanceOf(HttpError);
  });

  it("supports empty categories state", async () => {
    server.use(
      http.get(categoriesUrl, () => {
        return HttpResponse.json({ items: [] });
      }),
    );

    const response = await getCategories();

    expect(response.items).toEqual([]);
  });
});
