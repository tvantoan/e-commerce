import { CreateRatingRequest, Rating, RatingResponse } from "@/types/rating";
import { serverFetch } from "@/lib/server";

export const getRatings = async () => {
  return serverFetch<RatingResponse>("/ratings", {
    method: "GET",
  });
};

export const createRating = async ({
  productId,
  rating,
  comment,
  images,
}: {
  productId: number;
  rating: number;
  comment: string;
  images: string[];
}) => {
  const res = await serverFetch<unknown, CreateRatingRequest>("/ratings", {
    method: "POST",
    credentials: "include",

    body: {
      product_id: productId,
      rating,
      comment,
      images,
    },
  });
  return res;
};
