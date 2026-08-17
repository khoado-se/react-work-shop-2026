import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ProductMediaGallery } from "./product-media-gallery";

describe("ProductMediaGallery", () => {
  it("renders active image and image selectors", () => {
    render(
      <ProductMediaGallery
        activeImage="/images/home/home-01.png"
        images={["/images/home/home-01.png", "/images/home/home-02.png"]}
        onSelectImage={vi.fn()}
        title="Sofa"
      />,
    );

    expect(screen.getByAltText("Sofa")).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(2);
  });

  it("calls image selection callback", async () => {
    const user = userEvent.setup();
    const onSelectImage = vi.fn();

    render(
      <ProductMediaGallery
        activeImage="/images/home/home-01.png"
        images={["/images/home/home-01.png", "/images/home/home-02.png"]}
        onSelectImage={onSelectImage}
        title="Sofa"
      />,
    );

    await user.click(screen.getAllByRole("button")[1]!);

    expect(onSelectImage).toHaveBeenCalledWith("/images/home/home-02.png");
  });
});
