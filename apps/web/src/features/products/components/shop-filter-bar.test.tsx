import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { ProductFilters } from "../types";
import { ShopFilterBar } from "./shop-filter-bar";

const defaultFilters: ProductFilters = {
  page: 1,
  pageSize: 8,
  query: "",
  category: "all",
  sort: "default",
};

describe("ShopFilterBar", () => {
  it("renders summary and controls", () => {
    render(
      <ShopFilterBar
        categories={[{ value: "chairs", label: "Chairs", productCount: 6 }]}
        filters={defaultFilters}
        onCategoryChange={vi.fn()}
        onPageSizeChange={vi.fn()}
        onQueryChange={vi.fn()}
        onSortChange={vi.fn()}
        summaryText="Showing 1-8 of 16 results"
      />,
    );

    expect(screen.getByText("Showing 1-8 of 16 results")).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: "Show" })).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: "Short by" })).toBeInTheDocument();
  });

  it("calls handlers when filter fields change", async () => {
    const user = userEvent.setup();
    const onCategoryChange = vi.fn();
    const onSortChange = vi.fn();
    const onPageSizeChange = vi.fn();
    const onQueryChange = vi.fn();

    render(
      <ShopFilterBar
        categories={[{ value: "chairs", label: "Chairs", productCount: 6 }]}
        filters={defaultFilters}
        onCategoryChange={onCategoryChange}
        onPageSizeChange={onPageSizeChange}
        onQueryChange={onQueryChange}
        onSortChange={onSortChange}
        summaryText="Showing 1-8 of 16 results"
      />,
    );

    await user.selectOptions(screen.getByRole("combobox", { name: "Show" }), "12");
    await user.selectOptions(
      screen.getByRole("combobox", { name: "Short by" }),
      "price-desc",
    );
    await user.selectOptions(screen.getByLabelText("Category"), "chairs");
    fireEvent.change(screen.getByPlaceholderText("Search products"), {
      target: { value: "sofa" },
    });

    expect(onPageSizeChange).toHaveBeenCalledWith(12);
    expect(onSortChange).toHaveBeenCalledWith("price-desc");
    expect(onCategoryChange).toHaveBeenCalledWith("chairs");
    expect(onQueryChange).toHaveBeenCalledWith("sofa");
  });
});
