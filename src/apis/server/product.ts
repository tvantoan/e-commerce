import { serverFetch } from "@/lib/server";
import { Product } from "@/types/product";

export const getProductById = async (id: number) => {
  return serverFetch<Product>(`/products/${id}`, {
    method: "GET",
  });
};
