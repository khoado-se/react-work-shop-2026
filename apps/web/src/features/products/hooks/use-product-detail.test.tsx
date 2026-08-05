import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createWrapper } from "../../../test/test-providers";
import { useProductDetail } from "./use-product-detail";

const getProductsMock = vi.hoisted(() => vi.fn());

vi.mock("../../../api", () => ({
  getProducts: getProductsMock,
}));

describe("useProductDetail", () => {
  beforeEach(() => {
    getProductsMock.mockReset();
  });

  it("does not fetch when product id is null", () => {
    renderHook(() => useProductDetail(null), {
      wrapper: createWrapper(),
    });

    expect(getProductsMock).not.toHaveBeenCalled();
  });

  it("returns the matching product when available", async () => {
    getProductsMock.mockResolvedValue({
      total: 2,
      products: [
        { id: 1, name: "Alpha", price: 100 },
        { id: 2, name: "Beta", price: 200 },
      ],
    });

    const { result } = renderHook(() => useProductDetail(2), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data?.id).toBe(2);
    expect(getProductsMock).toHaveBeenCalledWith({ limit: 100 });
  });
});
