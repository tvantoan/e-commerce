import { clientGet, clientPost } from "@/lib/client";
import {
  CreateRatingRequest,
  Rating,
  RatingParams,
  RatingResponse,
} from "@/types/rating";

export const getRatings = async (params: RatingParams) => {
  return await clientGet<RatingResponse>("/ratings", {
    params: params,
  });
};
export const createRating = async (ratingData: {
  product_id: number;
  rating: number;
  comment: string;
  images: string[];
}) => {
  return await clientPost<Rating, CreateRatingRequest>(
    "/ratings",
    {
      product_id: ratingData.product_id,
      rating: ratingData.rating,
      comment: ratingData.comment,
      images: JSON.stringify(ratingData.images),
    },
    { withCredentials: true },
  );
};
