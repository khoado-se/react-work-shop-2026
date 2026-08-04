import { useQuery } from "@tanstack/react-query";
import { getProducts, type Product } from "../../../api";

export function useProductDetail(productId: number | null) {
  return useQuery({
    queryKey: ["products", "detail", productId],
    queryFn: async (): Promise<Product | null> => {
      if (!productId) {
        return null;
      }

      const response = await getProducts({ limit: 100 });
      const products = response.products ?? response.items ?? [];
      return products.find((product) => product.id === productId) ?? null;
    },
    enabled: typeof productId === "number" && productId > 0,
  });
}
