import { serverFetch } from "@/lib/server";
import { Category } from "@/types/category";

export const getCategories = async () => {
  return serverFetch<Category[]>("/categories", {
    method: "GET",
  });
};

export const getCategoryById = async (id: number) => {
  return serverFetch<Category>(`/categories/${id}`, {
    method: "GET",
  });
};
