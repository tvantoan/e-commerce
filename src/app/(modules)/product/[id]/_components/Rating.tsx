"use client";
import { Rating as RatingType } from "@/types/rating";
import { createRating, getRatings } from "@/apis/client/rating";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Product } from "@/types/product";

export default function Rating({ product }: { product: Product }) {
  const ratingLabels = ["", "Rất Tệ", "Tệ", "Bình thường", "Tốt", "Tuyệt vời"];
  const [ratings, setRatings] = useState<RatingType[]>([]);
  const [isOpen, setOpen] = useState<boolean>(false);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const reviewData = {
      product_id: product.id,
      rating,
      comment,
      images: [],
    };

    // Debug: kiểm tra dữ liệu sẽ gửi
    console.log("Submitting reviewData:", reviewData);

    try {
      const newReview = await createRating(reviewData);
      if (newReview) {
        setRatings((prevRatings) => [newReview, ...prevRatings]);
      }

      setComment("");
      setRating(5);
      setOpen(false);
    } catch (error) {
      console.error("Lỗi gửi đánh giá:", error);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      const response = await getRatings({ product_id: product.id }).catch(
        (err) => {
          console.error("Lỗi lấy dữ liệu ratings:", err);
          return { data: [], currentPage: 1, limit: 10, totalPages: 0 };
        },
      );
      if (isMounted && response?.data) {
        setRatings(response.data);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [product.id]);

  return (
    <div className="boxReview">
      <div className="boxReview-head is-flex is-justify-content-space-between is-align-items-center">
        <h2 className="title">Đánh giá {product.name} | Chính hãng</h2>
      </div>{" "}
      <div className="boxReview-review">
        <div className="boxReview-overview">
          <div className="boxReview-score has-product">
            <div className="rating">
              <span className="average-rating">{product.avg_rating || 0}</span>
              /5
            </div>{" "}
            <div className="item-star">
              <div className="star-container">
                <div className="icon is-active">
                  <svg
                    height={15}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 576 512"
                  >
                    <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                  </svg>
                </div>
                <div className="icon is-active">
                  <svg
                    height={15}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 576 512"
                  >
                    <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                  </svg>
                </div>
                <div className="icon is-active">
                  <svg
                    height={15}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 576 512"
                  >
                    <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                  </svg>
                </div>
                <div className="icon is-active">
                  <svg
                    height={15}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 576 512"
                  >
                    <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                  </svg>
                </div>
                <div className="icon is-active">
                  <svg
                    height={15}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 576 512"
                  >
                    <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                  </svg>
                </div>
              </div>{" "}
              <div className="star-container-level" style={{ width: "100%" }}>
                <div className="icon is-active">
                  <svg
                    height={15}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 576 512"
                  >
                    <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                  </svg>
                </div>
                <div className="icon is-active">
                  <svg
                    height={15}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 576 512"
                  >
                    <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                  </svg>
                </div>
                <div className="icon is-active">
                  <svg
                    height={15}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 576 512"
                  >
                    <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                  </svg>
                </div>
                <div className="icon is-active">
                  <svg
                    height={15}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 576 512"
                  >
                    <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                  </svg>
                </div>
                <div className="icon is-active">
                  <svg
                    height={15}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 576 512"
                  >
                    <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                  </svg>
                </div>
              </div>
            </div>{" "}
            <p className="boxReview-score__count">
              {ratings.length} lượt đánh giá
            </p>
          </div>{" "}
          <button
            type="button"
            className="button button__review"
            onClick={() => setOpen(true)}
          >
            Viết đánh giá
          </button>
        </div>{" "}
        <div className="boxReview-star has-product">
          {Array.from({ length: 5 }).map((_, index) => {
            // Tính số sao động: index chạy từ 0-4 tương ứng với mức sao từ 5 xuống 1
            const currentRating = 5 - index;
            const count =
              ratings.length > 0 &&
              ratings.filter((r) => r.rating === currentRating).length;

            return (
              <div
                key={currentRating}
                className="rating-level is-flex is-align-items-center is-justify-content-space-evenly"
              >
                <div className="star-count is-flex is-align-items-center">
                  <div>{currentRating}</div>{" "}
                  <div className="is-active">
                    <svg
                      height={15}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 576 512"
                    >
                      <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                    </svg>
                  </div>
                </div>{" "}
                <progress
                  max={ratings.length}
                  className="progress is-small m-0"
                  value={count}
                ></progress>{" "}
                <span>{count} đánh giá</span>
              </div>
            );
          })}
        </div>{" "}
        <div className="box-experience-review">
          <div className="title">Đánh giá theo trải nghiệm</div>{" "}
          <div className="experience-review__item">
            <div className="item-title">Hiệu năng</div>{" "}
            <div className="item-review-result is-flex">
              <div className="item-star">
                <div className="star-container">
                  <div className="icon is-active">
                    <svg
                      height={15}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 576 512"
                    >
                      <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                    </svg>
                  </div>
                  <div className="icon is-active">
                    <svg
                      height={15}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 576 512"
                    >
                      <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                    </svg>
                  </div>
                  <div className="icon is-active">
                    <svg
                      height={15}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 576 512"
                    >
                      <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                    </svg>
                  </div>
                  <div className="icon is-active">
                    <svg
                      height={15}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 576 512"
                    >
                      <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                    </svg>
                  </div>
                  <div className="icon is-active">
                    <svg
                      height={15}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 576 512"
                    >
                      <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                    </svg>
                  </div>
                </div>{" "}
                <div className="star-container-level" style={{ width: "100%" }}>
                  <div className="icon is-active">
                    <svg
                      height={15}
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 576 512"
                    >
                      <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                    </svg>
                  </div>
                </div>
              </div>{" "}
              <div className="item-point">5/5</div>{" "}
              <div className="item-review-count">(29 đánh giá)</div>
            </div>
          </div>
        </div>
      </div>{" "}
      <div id="review">
        <div className="box-review-filter">
          <div className="title">Lọc đánh giá theo</div>{" "}
          <div className="filter-container">
            <div className="filter-item active">Tất cả</div>{" "}
            <div className="filter-item">Có hình ảnh</div>{" "}
            <div className="filter-item">Đã mua hàng</div>{" "}
            <div className="filter-item star">
              <p>5 sao</p>
            </div>
            <div className="filter-item star">
              <p>4 sao</p>
            </div>
            <div className="filter-item star">
              <p>3 sao</p>
            </div>
            <div className="filter-item star">
              <p>2 sao</p>
            </div>
            <div className="filter-item star">
              <p>1 sao</p>
            </div>
          </div>
        </div>{" "}
        <div className="boxReview-comment">
          {ratings.length > 0 &&
            ratings.map((rating, index) => (
              <div className="boxReview-comment-item" key={index}>
                <div className="boxReview-comment-item-title is-flex">
                  <div className="is-flex is-align-items-center">
                    <p className="is-flex is-align-items-center is-justify-content-center name-letter mr-2">
                      U
                    </p>{" "}
                    <div className="block-info">
                      <div className="block-info__name">
                        <span className="name">User</span>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div className="boxReview-comment-item-review">
                  <div className="item-review-rating">
                    <div className="item-review-rating__star has-attribute">
                      {/* Vòng lặp render 5 ngôi sao */}
                      {[1, 2, 3, 4, 5].map((starValue) => {
                        // Nếu starValue nhỏ hơn hoặc bằng rating được lưu thì thêm class "is-active"
                        const isActive = starValue <= rating.rating;

                        return (
                          <div
                            key={starValue}
                            className={`icon ${isActive ? "is-active" : ""}`}
                          >
                            <svg
                              height={15}
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 576 512"
                            >
                              <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                            </svg>
                          </div>
                        );
                      })}

                      <div className="rating-label">
                        {ratingLabels[rating.rating]}
                      </div>
                    </div>

                    <div className="item-review-rating__list-attribute">
                      <div className="item-review-rating__item-attribute">
                        Hiệu năng Siêu mạnh mẽ
                      </div>
                      <div className="item-review-rating__item-attribute">
                        Thời lượng pin Cực khủng
                      </div>
                      <div className="item-review-rating__item-attribute">
                        Chất lượng camera Chụp đẹp, chuyên nghiệp
                      </div>
                    </div>
                  </div>
                  <div className="item-review-comment is-flex is-justify-content-space-between is-flex-direction-column">
                    <div className="comment-content">
                      <p>{rating.comment}</p>
                    </div>
                  </div>{" "}
                  <div className="date-time">
                    <div className="icon-clock">
                      <svg
                        height={15}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 512 512"
                      >
                        <path d="M232 120C232 106.7 242.7 96 256 96C269.3 96 280 106.7 280 120V243.2L365.3 300C376.3 307.4 379.3 322.3 371.1 333.3C364.6 344.3 349.7 347.3 338.7 339.1L242.7 275.1C236 271.5 232 264 232 255.1L232 120zM256 0C397.4 0 512 114.6 512 256C512 397.4 397.4 512 256 512C114.6 512 0 397.4 0 256C0 114.6 114.6 0 256 0zM48 256C48 370.9 141.1 464 256 464C370.9 464 464 370.9 464 256C464 141.1 370.9 48 256 48C141.1 48 48 141.1 48 256z"></path>
                      </svg>
                    </div>
                    {new Date(rating.created_at).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}

          {/* <a className="has-text-centered button__view-more-review is-flex is-align-items-center is-justify-content-center load-more">
          Xem tất cả đánh giá
          <div className="icon">
            <svg
              height={15}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 320 512"
            >
              <path d="M96 480c-8.188 0-16.38-3.125-22.62-9.375c-12.5-12.5-12.5-32.75 0-45.25L242.8 256L73.38 86.63c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l192 192c12.5 12.5 12.5 32.75 0 45.25l-192 192C112.4 476.9 104.2 480 96 480z"></path>
            </svg>
          </div>
        </a> */}
        </div>
      </div>{" "}
      <div className={`modal modal-review ${isOpen && "is-active"}`}>
        <div className="modal-background"></div>{" "}
        <div className="modal-content">
          <div className="review-container">
            <div className="content__close-btn modal__button"></div>{" "}
            <div
              className="content__close-btn-desk modal__button"
              onClick={() => setOpen(false)}
            >
              <div className="close-icon">
                <svg
                  height={15}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 384 512"
                >
                  <path d="M376.6 427.5c11.31 13.58 9.484 33.75-4.094 45.06c-5.984 4.984-13.25 7.422-20.47 7.422c-9.172 0-18.27-3.922-24.59-11.52L192 305.1l-135.4 162.5c-6.328 7.594-15.42 11.52-24.59 11.52c-7.219 0-14.48-2.438-20.47-7.422c-13.58-11.31-15.41-31.48-4.094-45.06l142.9-171.5L7.422 84.5C-3.891 70.92-2.063 50.75 11.52 39.44c13.56-11.34 33.73-9.516 45.06 4.094L192 206l135.4-162.5c11.3-13.58 31.48-15.42 45.06-4.094c13.58 11.31 15.41 31.48 4.094 45.06l-142.9 171.5L376.6 427.5z"></path>
                </svg>
              </div>
            </div>{" "}
            {/* rating */}
            <div className="title is-6 mb-0 px-4">
              Đánh giá &amp; nhận xét
            </div>{" "}
            <div className="modal-review-title is-flex is-align-items-center px-4">
              <Image
                src="https://cdn2.cellphones.com.vn/insecure/rs:fill:100:100/q:90/plain/https://cellphones.com.vn/media/wysiwyg/cps-ant.png"
                width={100}
                height={100}
                alt="product"
              />
              <p className="title-logged"> {product.name} | Chính hãng</p>
            </div>{" "}
            <form
              // enctype="multipart/form-data"
              className="modal-review-content p-4"
              onSubmit={handleSubmit}
            >
              <div className="title-review-star-items">Đánh giá chung</div>{" "}
              <div className="modal-review-star is-flex is-justify-content-space-between review-all my-3">
                <div className="star-all is-flex is-justify-content-space-evenly">
                  {ratingLabels.map((label, index) => {
                    const starValue = index + 1; // Giá trị sao từ 1 đến 5
                    const isActive = starValue <= rating; // Active nếu nhỏ hơn hoặc bằng sao được chọn

                    return (
                      <div
                        key={starValue}
                        className="modal__button has-text-centered"
                        onClick={() => setRating(starValue)}
                        style={{ cursor: "pointer" }}
                      >
                        <div className={`icon ${isActive ? "is-active" : ""}`}>
                          <svg
                            height={15}
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 576 512"
                          >
                            <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                          </svg>
                        </div>
                        <p>{label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="title-review-star-items">Theo trải nghiệm</div>{" "}
              <div className="modal-review-star is-flex is-justify-content-space-between my-1 p-1">
                <p className="label-review">Hiệu năng</p>{" "}
                <div className="star is-flex is-justify-content-space-evenly">
                  <div className="modal__button has-text-centered">
                    <div
                      className="icon is-active"
                      style={{ cursor: "pointer" }}
                    >
                      <svg
                        height={15}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 576 512"
                      >
                        <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="modal__button has-text-centered">
                    <div
                      className="icon is-active"
                      style={{ cursor: "pointer" }}
                    >
                      <svg
                        height={15}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 576 512"
                      >
                        <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="modal__button has-text-centered">
                    <div
                      className="icon is-active"
                      style={{ cursor: "pointer" }}
                    >
                      <svg
                        height={15}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 576 512"
                      >
                        <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="modal__button has-text-centered">
                    <div
                      className="icon is-active"
                      style={{ cursor: "pointer" }}
                    >
                      <svg
                        height={15}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 576 512"
                      >
                        <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="modal__button has-text-centered">
                    <div
                      className="icon is-active"
                      style={{ cursor: "pointer" }}
                    >
                      <svg
                        height={15}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 576 512"
                      >
                        <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                      </svg>
                    </div>
                  </div>
                </div>{" "}
                <div className="modal-review-star-status">Siêu mạnh mẽ</div>
              </div>
              <div className="modal-review-star is-flex is-justify-content-space-between my-1 p-1">
                <p className="label-review">Thời lượng pin</p>{" "}
                <div className="star is-flex is-justify-content-space-evenly">
                  <div className="modal__button has-text-centered">
                    <div
                      className="icon is-active"
                      style={{ cursor: "pointer" }}
                    >
                      <svg
                        height={15}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 576 512"
                      >
                        <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="modal__button has-text-centered">
                    <div
                      className="icon is-active"
                      style={{ cursor: "pointer" }}
                    >
                      <svg
                        height={15}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 576 512"
                      >
                        <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="modal__button has-text-centered">
                    <div
                      className="icon is-active"
                      style={{ cursor: "pointer" }}
                    >
                      <svg
                        height={15}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 576 512"
                      >
                        <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="modal__button has-text-centered">
                    <div
                      className="icon is-active"
                      style={{ cursor: "pointer" }}
                    >
                      <svg
                        height={15}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 576 512"
                      >
                        <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="modal__button has-text-centered">
                    <div
                      className="icon is-active"
                      style={{ cursor: "pointer" }}
                    >
                      <svg
                        height={15}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 576 512"
                      >
                        <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                      </svg>
                    </div>
                  </div>
                </div>{" "}
                <div className="modal-review-star-status">Cực khủng</div>
              </div>
              <div className="modal-review-star is-flex is-justify-content-space-between my-1 p-1">
                <p className="label-review">Chất lượng camera</p>{" "}
                <div className="star is-flex is-justify-content-space-evenly">
                  <div className="modal__button has-text-centered">
                    <div
                      className="icon is-active"
                      style={{ cursor: "pointer" }}
                    >
                      <svg
                        height={15}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 576 512"
                      >
                        <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="modal__button has-text-centered">
                    <div
                      className="icon is-active"
                      style={{ cursor: "pointer" }}
                    >
                      <svg
                        height={15}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 576 512"
                      >
                        <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="modal__button has-text-centered">
                    <div
                      className="icon is-active"
                      style={{ cursor: "pointer" }}
                    >
                      <svg
                        height={15}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 576 512"
                      >
                        <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="modal__button has-text-centered">
                    <div
                      className="icon is-active"
                      style={{ cursor: "pointer" }}
                    >
                      <svg
                        height={15}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 576 512"
                      >
                        <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="modal__button has-text-centered">
                    <div
                      className="icon is-active"
                      style={{ cursor: "pointer" }}
                    >
                      <svg
                        height={15}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 576 512"
                      >
                        <path d="M381.2 150.3L524.9 171.5C536.8 173.2 546.8 181.6 550.6 193.1C554.4 204.7 551.3 217.3 542.7 225.9L438.5 328.1L463.1 474.7C465.1 486.7 460.2 498.9 450.2 506C440.3 513.1 427.2 514 416.5 508.3L288.1 439.8L159.8 508.3C149 514 135.9 513.1 126 506C116.1 498.9 111.1 486.7 113.2 474.7L137.8 328.1L33.58 225.9C24.97 217.3 21.91 204.7 25.69 193.1C29.46 181.6 39.43 173.2 51.42 171.5L195 150.3L259.4 17.97C264.7 6.954 275.9-.0391 288.1-.0391C300.4-.0391 311.6 6.954 316.9 17.97L381.2 150.3z"></path>
                      </svg>
                    </div>
                  </div>
                </div>{" "}
                <div className="modal-review-star-status">
                  Chụp đẹp, chuyên nghiệp
                </div>
              </div>{" "}
              <textarea
                placeholder="Xin mời chia sẻ một số cảm nhận về sản phẩm (nhập tối thiểu 15 kí tự)"
                className="textarea"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              ></textarea>{" "}
              <div className="group-input is-flex">
                <input
                  id="image"
                  accept="image/x-png,image/gif,image/jpeg"
                  type="file"
                  className="is-hidden modal__button"
                />{" "}
                <label
                  htmlFor="image"
                  className="btn-add modal__button is-flex is-flex-direction-column is-align-items-center my-2"
                >
                  <div className="input-icon">
                    <svg
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3 8C3 8.55 3.45 9 4 9C4.55 9 5 8.55 5 8V6H7C7.55 6 8 5.55 8 5C8 4.45 7.55 4 7 4H5V2C5 1.45 4.55 1 4 1C3.45 1 3 1.45 3 2V4H1C0.45 4 0 4.45 0 5C0 5.55 0.45 6 1 6H3V8Z"
                        fill="#637381"
                      ></path>
                      <circle cx={13} cy={14} r={3} fill="#637381"></circle>
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M17.83 6H21C22.1 6 23 6.9 23 8V20C23 21.1 22.1 22 21 22H5C3.9 22 3 21.1 3 20V9.72C3.3 9.89 3.63 10 4 10C5.1 10 6 9.1 6 8V7H7C8.1 7 9 6.1 9 5C9 4.63 8.89 4.3 8.72 4H15.12C15.68 4 16.22 4.24 16.59 4.65L17.83 6ZM8 14C8 16.76 10.24 19 13 19C15.76 19 18 16.76 18 14C18 11.24 15.76 9 13 9C10.24 9 8 11.24 8 14Z"
                        fill="#637381"
                      ></path>
                    </svg>
                  </div>
                  Thêm hình ảnh
                </label>
              </div>{" "}
              <div className="clear__review"></div>{" "}
              <div className="button-container">
                <button
                  type="submit"
                  className="button modal__button has-text-white"
                >
                  GỬI ĐÁNH GIÁ
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
