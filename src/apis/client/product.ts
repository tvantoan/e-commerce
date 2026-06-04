import { ProductParams, ProductListResponse } from "@/types/product";
import { clientGet } from "@/lib/client";
export const getProducts = async (params: ProductParams) => {
  const response = await clientGet<ProductListResponse>("/products", {
    params: params,
  });

  return response;
};
