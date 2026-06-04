import { clientGet } from "@/lib/client";
import { Category } from "@/types/category";

export const getCategoryById = async (id: number) => {
  return await clientGet<Category>(`/categories/${id}`);
};

export const getCategories = async () => {
  return await clientGet<Category[]>(`/categories`);
};
