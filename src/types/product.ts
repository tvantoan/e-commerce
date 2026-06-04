export type Product = {
  id: number;
  name: string;
  images: string[];
  salePrice: string;
  basePrice: string;
  versions: string[];
  colors: { color: string; price: string }[];
  description: string;
  specs: { name: string; value: string }[];
  warranty: string[];
};

export type ProductSummary = {
  id: number;
  name: string;
  images: string;
  salePrice: string;
  basePrice: string;
  avg_rating: number;
  category: { name: string };
  stock: number;
  category_id: number;
};

export type ProductListResponse = {
  data: ProductSummary[];
  total: number;
  page: number;
  limit: number;
};

export type SearchParams = {
  limit?: number;
  page?: number;
  order?: string;
  filter?: string;
  search?: string;
  name?: string;
  category_id?: number;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: "avg_rating" | "base_price" | "created_at";
  sortOrder?: "ASC" | "DESC";
  onSale?: boolean;
};
