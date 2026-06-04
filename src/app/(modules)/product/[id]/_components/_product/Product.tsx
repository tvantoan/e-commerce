"use client";
import Image from "next/image";
import Link from "next/link";
import Left from "./Left";
import Description from "./Description";
import { useEffect, useState } from "react";
import Comment from "@/components/shared/purecss/Comment";
import { Product as ProductType } from "@/types/product";
import Right from "@/app/(modules)/product/[id]/_components/_product/Right";
import Rating from "@/app/(modules)/product/[id]/_components/Rating";

export default function Product({ product }: { product: ProductType }) {
  return (
    <section className="block-detail-product">
      <div className="box-detail-product columns m-0">
        <Left product={product} />
        <Right product={product} />
      </div>{" "}
      <div>
        <div
          data-v-7496f6e0=""
          id="block-same-product"
          className="block-same-product"
        >
          <div data-v-7496f6e0="" className="same-product-head">
            <h2 data-v-7496f6e0="" className="same-product-title mt-2">
              Có thể bạn cũng thích
            </h2>
          </div>{" "}
          <div
            data-v-7496f6e0=""
            className="same-product-options-list is-flex is-justify-content-space-between"
          >
            <div
              data-v-7496f6e0=""
              className="product-options-tabs"
              style={{ display: "none" }}
            >
              <div data-v-7496f6e0="" className="item button__tab active">
                <p data-v-7496f6e0="">Sản phẩm tương tự</p>
              </div>
            </div>
          </div>{" "}
          <div data-v-7496f6e0="" className="product-list-swiper">
            <div className="swiper-container swiper-container-initialized swiper-container-horizontal p-2">
              <div
                className="swiper-wrapper"
                style={{ transform: "translate3d(0px, 0px, 0px)" }}
              >
                <div
                  className="swiper-slide swiper-slide-active"
                  style={{ width: "228.8px", marginRight: "10px" }}
                >
                  <div className="product-info-container" is-compare="true">
                    <div className="product-info">
                      <Link
                        rel=""
                        href="https://cellphones.com.vn/robot-hut-bui-roborock-q-revo-edge-5v1.html"
                        className="product__link button__link"
                      >
                        <div className="product__image">
                          <Image
                            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/r/o/roborock-q-revo-edge-5v1.png"
                            width={358}
                            height={358}
                            alt="Robot hút bụi lau nhà Roborock Q Revo EDGE 5V1"
                            className="product__img"
                          />
                        </div>{" "}
                        <div className="product__name">
                          <h3>{product.name}</h3>
                        </div>{" "}
                        <div className="block-box-price">
                          <div
                            className="box-info__installment"
                            style={{ display: "none" }}
                          >
                            Trả góp 0%
                          </div>{" "}
                          <span
                            className="title-price"
                            style={{ display: "none" }}
                          >
                            :
                          </span>{" "}
                          <div className="box-info__box-price">
                            <p className="product__price--show">
                              {product.salePrice}đ
                            </p>{" "}
                            <p className="product__price--through">
                              {product.basePrice}đ
                            </p>{" "}
                            <div className="product__price--percent">
                              <p className="product__price--percent-detail">
                                Giảm&nbsp;<span>16%</span>
                              </p>
                            </div>
                          </div>
                        </div>{" "}
                        <div className="product__promotions">
                          <div></div>
                        </div>{" "}
                        <div
                          className="product__promotions"
                          style={{ display: "none" }}
                        >
                          <div className="promotion">
                            <p className="gift-cont"></p>
                          </div>
                        </div>
                      </Link>{" "}
                      <div
                        className="product__sticker-doc-quyen"
                        style={{ display: "none" }}
                        data-src="https://cdn2.cellphones.com.vn/70x/media/sticker/sticker-doc-quyen-3.svg"
                      ></div>
                    </div>{" "}
                    <div className="bottom-div">
                      <div></div>{" "}
                      <div className="btn-wish-list">
                        <button id="wishListBtn">
                          <div className="btn__effect button__add-wishlist inactive">
                            <svg
                              viewBox="20 18 29 28"
                              aria-
                              focusable="false"
                              className="heart-border icon-svg icon-svg--color-cps"
                            >
                              <path d="M28.3 21.1a4.3 4.3 0 0 1 4.1 2.6 2.5 2.5 0 0 0 2.3 1.7c1 0 1.7-.6 2.2-1.7a3.7 3.7 0 0 1 3.7-2.6c2.7 0 5.2 2.7 5.3 5.8.2 4-5.4 11.2-9.3 15a2.8 2.8 0 0 1-2 1 3.4 3.4 0 0 1-2.2-1c-9.6-10-9.4-13.2-9.3-15 0-1 .6-5.8 5.2-5.8m0-3c-5.3 0-7.9 4.3-8.2 8.5-.2 3.2.4 7.2 10.2 17.4a6.3 6.3 0 0 0 4.3 1.9 5.7 5.7 0 0 0 4.1-1.9c1.1-1 10.6-10.7 10.3-17.3-.2-4.6-4-8.6-8.4-8.6a7.6 7.6 0 0 0-6 2.7 8.1 8.1 0 0 0-6.2-2.7z"></path>
                            </svg>{" "}
                            <svg
                              viewBox="0 0 19.2 18.5"
                              aria-
                              focusable="false"
                              className="heart-stroke icon-svg icon-svg--color-silver"
                            >
                              <path d="M9.66 18.48a4.23 4.23 0 0 1-2.89-1.22C.29 10.44-.12 7.79.02 5.67.21 2.87 1.95.03 5.42.01c1.61-.07 3.16.57 4.25 1.76A5.07 5.07 0 0 1 13.6 0c2.88 0 5.43 2.66 5.59 5.74.2 4.37-6.09 10.79-6.8 11.5-.71.77-1.7 1.21-2.74 1.23z"></path>
                            </svg>{" "}
                            <svg
                              viewBox="0 0 19.2 18.5"
                              aria-
                              focusable="false"
                              className="heart-full icon-svg icon-svg--color-cps"
                            >
                              <path d="M9.66 18.48a4.23 4.23 0 0 1-2.89-1.22C.29 10.44-.12 7.79.02 5.67.21 2.87 1.95.03 5.42.01c1.61-.07 3.16.57 4.25 1.76A5.07 5.07 0 0 1 13.6 0c2.88 0 5.43 2.66 5.59 5.74.2 4.37-6.09 10.79-6.8 11.5-.71.77-1.7 1.21-2.74 1.23z"></path>
                            </svg>{" "}
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width={20}
                              height={20}
                              viewBox="5.707 17 48 20"
                              className="broken-heart"
                            >
                              <g fill="#3b82f6">
                                <path
                                  d="M29.865 32.735V18.703a4.562 4.562 0 0 0-3.567-1.476c-2.916.017-4.378 2.403-4.538 4.756-.118 1.781.227 4.006 5.672 9.737a3.544 3.544 0 0 0 2.428 1.025l-.008-.008.013-.002z"
                                  className="broken-heart--left"
                                ></path>{" "}
                                <path
                                  d="M37.868 22.045c-.135-2.588-2.277-4.823-4.697-4.823a4.258 4.258 0 0 0-3.302 1.487l-.004-.003v14.035a3.215 3.215 0 0 0 2.289-1.033c.598-.596 5.882-5.99 5.714-9.663z"
                                  className="broken-heart--right"
                                ></path>
                              </g>{" "}
                              <path
                                fill="none"
                                stroke="#FFF"
                                strokeMiterlimit={10}
                                d="M29.865 18.205v14.573"
                                className="broken-heart--crack"
                              ></path>
                            </svg>{" "}
                            <span className="effect-group">
                              <span className="effect"></span>{" "}
                              <span className="effect"></span>{" "}
                              <span className="effect"></span>{" "}
                              <span className="effect"></span>{" "}
                              <span className="effect"></span>
                            </span>
                          </div>{" "}
                          <span className="text-wishlist">&nbsp;Yêu thích</span>
                        </button>
                      </div>
                    </div>{" "}
                    <div className="install-0-tag">
                      <span>
                        Trả góp <strong>0%</strong>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="swiper-button-prev button__view-product-prev swiper-button-disabled"
                tabIndex={-1}
                role="button"
                aria-label="Previous slide"
                aria-
              >
                <svg
                  width={20}
                  height={20}
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    width={19}
                    height={19}
                    transform="translate(0.5 0.5)"
                    fill="white"
                  ></rect>{" "}
                  <path
                    d="M12.375 5.25L7.625 10L12.375 14.75"
                    stroke="#18181B"
                    strokeWidth="1.58333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <div
                className="swiper-button-next button__view-product-next"
                tabIndex={0}
                role="button"
                aria-label="Next slide"
                aria-
              >
                <svg
                  width={20}
                  height={20}
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    width={19}
                    height={19}
                    transform="translate(0.5 0.5)"
                    fill="white"
                  ></rect>{" "}
                  <path
                    d="M7.625 5.25L12.375 10L7.625 14.75"
                    stroke="#18181B"
                    strokeWidth="1.58333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <span
                className="swiper-notification"
                aria-live="assertive"
                aria-atomic="true"
              ></span>
            </div>
          </div>
        </div>
      </div>{" "}
      <Description />
      <Rating product={product} />
      <Comment />
    </section>
  );
}
