import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ShopPagination } from "./shop-pagination";

describe("ShopPagination", () => {
  it("does not render pagination when there is only one page", () => {
    const { container } = render(
      <ShopPagination currentPage={1} onPageChange={vi.fn()} totalPages={1} />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it("renders page buttons and allows switching pages", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();

    render(<ShopPagination currentPage={2} onPageChange={onPageChange} totalPages={4} />);

    await user.click(screen.getByRole("button", { name: "4" }));

    expect(onPageChange).toHaveBeenCalledWith(4);
  });

  it("disables next button on the last page", () => {
    render(<ShopPagination currentPage={3} onPageChange={vi.fn()} totalPages={3} />);

    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
  });
});
