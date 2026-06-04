export type Rating = {
  product_id: number;
  rating: number;
  comment: string;
  model_rating: number;
  user_id: number;
  created_at: string;
  id: number;
};

export type RatingResponse = {
  data: Rating[];
  currentPage: number;
  limit: number;
  totalPages: number;
};

export type CreateRatingRequest = {
  product_id: number;
  rating: number;
  comment: string;
  images: string;
};

export type RatingParams = {
  limit?: string;
  page?: string;
  order?: string;
  filter?: string;
  search?: string;
  product_id?: number;
};
