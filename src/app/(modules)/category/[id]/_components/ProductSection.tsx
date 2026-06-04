"use client";

import { getProducts } from "@/apis/client/product";
import { Category } from "@/types/category";
import { ProductSummary, ProductParams } from "@/types/product";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const sortCriteria = [
  {
    name: "Đánh giá cao",
    criteria: "avg_rating",
    icon: (
      <svg
        stroke="currentColor"
        fill="currentColor"
        stroke-width="0"
        viewBox="0 0 24 24"
        className="size-5"
        height="1em"
        width="1em"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g id="Star">
          <path d="M16.6,20.463a1.5,1.5,0,0,1-.7-.174l-3.666-1.927a.5.5,0,0,0-.464,0L8.1,20.289a1.5,1.5,0,0,1-2.177-1.581l.7-4.082a.5.5,0,0,0-.143-.442L3.516,11.293a1.5,1.5,0,0,1,.832-2.559l4.1-.6a.5.5,0,0,0,.376-.273l1.833-3.714a1.5,1.5,0,0,1,2.69,0l1.833,3.714a.5.5,0,0,0,.376.274l4.1.6a1.5,1.5,0,0,1,.832,2.559l-2.965,2.891a.5.5,0,0,0-.144.442l.7,4.082A1.5,1.5,0,0,1,16.6,20.463Zm-3.9-2.986L16.364,19.4a.5.5,0,0,0,.725-.527l-.7-4.082a1.5,1.5,0,0,1,.432-1.328l2.965-2.89a.5.5,0,0,0-.277-.853l-4.1-.6a1.5,1.5,0,0,1-1.13-.821L12.449,4.594a.516.516,0,0,0-.9,0L9.719,8.308a1.5,1.5,0,0,1-1.13.82l-4.1.6a.5.5,0,0,0-.277.853L7.18,13.468A1.5,1.5,0,0,1,7.611,14.8l-.7,4.082a.5.5,0,0,0,.726.527L11.3,17.477a1.5,1.5,0,0,1,1.4,0Z"></path>
        </g>
      </svg>
    ),
  },
  {
    name: "Khuyến mãi HOT",
    criteria: "hot_deal",
    icon: (
      <svg
        stroke="currentColor"
        fill="currentColor"
        stroke-width="0"
        viewBox="0 0 24 24"
        className="size-5"
        height="1em"
        width="1em"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g id="Discount_1">
          <path d="M21.953,12c0,0.591 -0.346,1.124 -0.839,1.61c-0.295,0.29 -0.639,0.568 -0.942,0.85c-0.242,0.225 -0.46,0.446 -0.562,0.692c-0.107,0.257 -0.114,0.576 -0.105,0.913c0.011,0.416 0.056,0.855 0.059,1.265c0.006,0.691 -0.123,1.304 -0.526,1.708c-0.404,0.403 -1.017,0.532 -1.708,0.526c-0.41,-0.004 -0.849,-0.048 -1.264,-0.059c-0.337,-0.009 -0.657,-0.002 -0.914,0.105c-0.246,0.102 -0.467,0.32 -0.692,0.562c-0.282,0.303 -0.56,0.647 -0.85,0.941c-0.486,0.494 -1.019,0.84 -1.61,0.84c-0.591,-0 -1.124,-0.346 -1.61,-0.84c-0.29,-0.294 -0.568,-0.638 -0.85,-0.941c-0.225,-0.242 -0.447,-0.46 -0.692,-0.562c-0.257,-0.107 -0.577,-0.114 -0.913,-0.105c-0.416,0.011 -0.855,0.055 -1.265,0.059c-0.691,0.006 -1.305,-0.123 -1.708,-0.526c-0.404,-0.404 -0.532,-1.017 -0.526,-1.708c0.003,-0.41 0.048,-0.849 0.059,-1.265c0.009,-0.337 0.002,-0.656 -0.105,-0.914c-0.102,-0.245 -0.32,-0.466 -0.562,-0.691c-0.302,-0.282 -0.646,-0.56 -0.941,-0.85c-0.493,-0.486 -0.84,-1.019 -0.84,-1.61c0,-0.591 0.347,-1.124 0.84,-1.61c0.295,-0.29 0.639,-0.568 0.941,-0.85c0.242,-0.225 0.46,-0.446 0.562,-0.691c0.107,-0.258 0.114,-0.577 0.105,-0.914c-0.011,-0.416 -0.056,-0.855 -0.059,-1.265c-0.006,-0.691 0.122,-1.304 0.526,-1.708c0.403,-0.403 1.017,-0.532 1.708,-0.526c0.41,0.004 0.849,0.048 1.265,0.059c0.336,0.009 0.656,0.002 0.913,-0.105c0.245,-0.102 0.467,-0.32 0.692,-0.562c0.282,-0.303 0.56,-0.647 0.85,-0.941c0.486,-0.494 1.019,-0.84 1.61,-0.84c0.591,0 1.124,0.346 1.61,0.84c0.29,0.294 0.568,0.638 0.85,0.941c0.225,0.242 0.446,0.46 0.692,0.562c0.257,0.107 0.577,0.114 0.914,0.105c0.415,-0.011 0.854,-0.055 1.264,-0.059c0.691,-0.006 1.304,0.123 1.708,0.526c0.403,0.404 0.532,1.017 0.526,1.708c-0.003,0.41 -0.048,0.849 -0.059,1.265c-0.009,0.337 -0.002,0.656 0.105,0.913c0.102,0.246 0.32,0.467 0.562,0.692c0.303,0.282 0.647,0.56 0.942,0.85c0.493,0.486 0.839,1.019 0.839,1.61Zm-1,0c0,-0.188 -0.088,-0.355 -0.206,-0.518c-0.164,-0.226 -0.388,-0.437 -0.622,-0.646c-0.583,-0.521 -1.205,-1.04 -1.439,-1.604c-0.242,-0.585 -0.177,-1.399 -0.136,-2.178c0.017,-0.315 0.027,-0.622 -0.015,-0.895c-0.029,-0.191 -0.08,-0.365 -0.204,-0.489c-0.125,-0.125 -0.299,-0.176 -0.49,-0.205c-0.273,-0.042 -0.58,-0.032 -0.895,-0.015c-0.779,0.041 -1.593,0.106 -2.177,-0.136c-0.565,-0.234 -1.084,-0.855 -1.605,-1.439c-0.209,-0.234 -0.42,-0.458 -0.646,-0.622c-0.163,-0.118 -0.33,-0.206 -0.518,-0.206c-0.187,0 -0.355,0.088 -0.518,0.206c-0.226,0.164 -0.437,0.388 -0.646,0.622c-0.521,0.584 -1.04,1.205 -1.605,1.439c-0.584,0.242 -1.398,0.177 -2.177,0.136c-0.315,-0.017 -0.622,-0.027 -0.895,0.015c-0.192,0.029 -0.365,0.08 -0.49,0.205c-0.125,0.124 -0.175,0.298 -0.204,0.489c-0.042,0.273 -0.032,0.58 -0.016,0.895c0.042,0.779 0.107,1.593 -0.135,2.177c-0.234,0.565 -0.855,1.084 -1.439,1.605c-0.234,0.209 -0.458,0.42 -0.622,0.646c-0.118,0.163 -0.206,0.33 -0.206,0.518c0,0.188 0.088,0.355 0.206,0.518c0.164,0.226 0.388,0.437 0.622,0.646c0.584,0.521 1.205,1.04 1.439,1.605c0.242,0.584 0.177,1.398 0.135,2.177c-0.016,0.315 -0.026,0.622 0.016,0.895c0.029,0.191 0.079,0.365 0.204,0.489c0.125,0.125 0.298,0.176 0.49,0.205c0.273,0.042 0.58,0.032 0.895,0.015c0.779,-0.041 1.593,-0.106 2.177,0.136c0.565,0.234 1.084,0.855 1.605,1.439c0.209,0.234 0.42,0.458 0.646,0.622c0.163,0.118 0.331,0.206 0.518,0.206c0.188,-0 0.355,-0.088 0.518,-0.206c0.226,-0.164 0.437,-0.388 0.646,-0.622c0.521,-0.584 1.04,-1.205 1.605,-1.439c0.584,-0.242 1.398,-0.177 2.177,-0.136c0.315,0.017 0.622,0.027 0.895,-0.015c0.191,-0.029 0.365,-0.08 0.49,-0.205c0.124,-0.124 0.175,-0.298 0.204,-0.489c0.042,-0.273 0.032,-0.58 0.015,-0.895c-0.041,-0.779 -0.106,-1.593 0.136,-2.178c0.234,-0.564 0.856,-1.083 1.439,-1.604c0.234,-0.209 0.458,-0.42 0.622,-0.646c0.118,-0.163 0.206,-0.33 0.206,-0.518Zm-10.531,-1.762c-0.396,0.396 -1.039,0.396 -1.435,-0c-0.396,-0.396 -0.396,-1.04 -0,-1.436c0.396,-0.396 1.039,-0.396 1.435,0c0.396,0.396 0.396,1.04 0,1.436Zm4.471,-1.838c0.195,-0.195 0.512,-0.195 0.707,0c0.195,0.195 0.195,0.512 -0,0.707l-6.493,6.493c-0.195,0.195 -0.512,0.195 -0.707,0c-0.195,-0.195 -0.195,-0.512 -0,-0.707l6.493,-6.493Zm-1.315,5.363c0.396,-0.396 1.039,-0.396 1.435,0c0.396,0.396 0.396,1.04 0,1.436c-0.396,0.396 -1.039,0.396 -1.435,-0c-0.397,-0.396 -0.397,-1.04 -0,-1.436Z"></path>
        </g>
      </svg>
    ),
  },
  {
    name: "Giá Thấp - Cao",
    criteria: "price_asc",
    icon: (
      <svg
        stroke="currentColor"
        fill="currentColor"
        stroke-width="0"
        viewBox="0 0 24 24"
        className="size-5"
        height="1em"
        width="1em"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M18.5 17.25a.75.75 0 0 1-1.5 0V7.56l-2.22 2.22a.75.75 0 1 1-1.06-1.06l3.5-3.5a.75.75 0 0 1 1.06 0l3.5 3.5a.75.75 0 0 1-1.06 1.06L18.5 7.56v9.69Zm-15.75.25a.75.75 0 0 1 0-1.5h9.5a.75.75 0 0 1 0 1.5h-9.5Zm0-5a.75.75 0 0 1 0-1.5h5.5a.75.75 0 0 1 0 1.5h-5.5Zm0-5a.75.75 0 0 1 0-1.5h3.5a.75.75 0 0 1 0 1.5h-3.5Z"></path>
      </svg>
    ),
  },
  {
    name: "Giá Cao - Thấp",
    criteria: "price_desc",
    icon: (
      <svg
        stroke="currentColor"
        fill="currentColor"
        stroke-width="0"
        viewBox="0 0 24 24"
        className="size-5"
        height="1em"
        width="1em"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M18.5 16.44V6.75a.75.75 0 0 0-1.5 0v9.69l-2.22-2.22a.75.75 0 1 0-1.06 1.06l3.5 3.5a.75.75 0 0 0 1.06 0l3.5-3.5a.75.75 0 1 0-1.06-1.06l-2.22 2.22ZM2 7.25a.75.75 0 0 1 .75-.75h9.5a.75.75 0 0 1 0 1.5h-9.5A.75.75 0 0 1 2 7.25Zm0 5a.75.75 0 0 1 .75-.75h5.5a.75.75 0 0 1 0 1.5h-5.5a.75.75 0 0 1-.75-.75Zm0 5a.75.75 0 0 1 .75-.75h3.5a.75.75 0 0 1 0 1.5h-3.5a.75.75 0 0 1-.75-.75Z"></path>
      </svg>
    ),
  },
];
export default function ProductSection({ category }: { category: Category }) {
  const [products, setProducts] = useState<ProductSummary[]>([]);
  const [sortBy, setSortBy] = useState<ProductParams["sortBy"]>("avg_rating");
  const query = useMemo<ProductParams>(
    () => ({
      category_id: category?.id,
      sortBy: sortBy ?? "avg_rating",
      sortOrder: "DESC",
      limit: 20,
    }),
    [category?.id, sortBy],
  );
  useEffect(() => {
    async function fetchProducts() {
      const response = await getProducts(query);
      console.log("products", response);

      setProducts(response.data || []);
    }
    fetchProducts();
  }, [query]);
  return (
    <div id="blockFilterSort" className="block-filter-sort">
      <div className="filter-block">
        <div className="filter-sort__title">Chọn theo tiêu chí</div>{" "}
        <div className="filter-module-container bannerTopHead">
          <div id="filterModule">
            <div className="filter-sort__list-filter">
              <div className="filter-wrapper">
                <button className="btn-filter button__filter-parent filter-button active">
                  <svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="icon"
                  >
                    <path
                      fill="none"
                      d="M4 4H20V6.172C19.9999 6.70239 19.7891 7.21101 19.414 7.586L15 12V19L9 21V12.5L4.52 7.572C4.18545 7.20393 4.00005 6.7244 4 6.227V4Z"
                      stroke="#D70018"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  Bộ lọc
                </button>{" "}
                <div id="filterAll" className="list-filter-child all">
                  <div className="header-filter-all">
                    <div className="title">
                      <svg
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="icon"
                      >
                        <path
                          d="M4 4H20V6.172C19.9999 6.70239 19.7891 7.21101 19.414 7.586L15 12V19L9 21V12.5L4.52 7.572C4.18545 7.20393 4.00005 6.7244 4 6.227V4Z"
                          stroke="#1D1D20"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      Bộ lọc
                    </div>{" "}
                    <button className="btn-close">× Đóng</button>
                  </div>{" "}
                  <div className="listFilter">
                    <div className="filter-wrapper">
                      <div className="is-flex title-filter">
                        <p>Tính năng</p>{" "}
                        <span
                          className="icon tooltip-filter"
                          style={{ display: "none" }}
                        >
                          <svg
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx={9}
                              cy={9}
                              r="7.5"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></circle>{" "}
                            <path
                              d="M8.9999 5.66667H9.00824"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>{" "}
                            <path
                              d="M8.1665 9H8.99984V12.3333H9.83317"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </div>{" "}
                      <ul>
                        <li>
                          <button className="btn-filter btn-filter-item button__filter-child active">
                            Hỗ trợ tường ảo
                            <span className="icon tooltip-filter">
                              <svg
                                width={18}
                                height={18}
                                viewBox="0 0 18 18"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <circle
                                  cx={9}
                                  cy={9}
                                  r="7.5"
                                  stroke="#71717A"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                ></circle>{" "}
                                <path
                                  d="M8.9999 5.66667H9.00824"
                                  stroke="#71717A"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                ></path>{" "}
                                <path
                                  d="M8.1665 9H8.99984V12.3333H9.83317"
                                  stroke="#71717A"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                ></path>
                              </svg>
                            </span>
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>{" "}
                  <div className="btn-filter-group show">
                    <button className="button is-small is-danger is-light">
                      Thiết lập lại
                    </button>{" "}
                    <button className="button is-small is-danger submit">
                      Xem kết quả
                    </button>
                  </div>
                </div>
              </div>{" "}
              <button className="btn-filter button__filter-parent">
                <svg
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="icon"
                >
                  <circle
                    cx={7}
                    cy={17}
                    r={2}
                    stroke="#1D1D20"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></circle>{" "}
                  <circle
                    cx={17}
                    cy={17}
                    r={2}
                    stroke="#1D1D20"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></circle>{" "}
                  <path
                    d="M5 17.75C5.41421 17.75 5.75 17.4142 5.75 17C5.75 16.5858 5.41421 16.25 5 16.25V17.75ZM3 17H2.25C2.25 17.4142 2.58579 17.75 3 17.75V17ZM3.75 13C3.75 12.5858 3.41421 12.25 3 12.25C2.58579 12.25 2.25 12.5858 2.25 13H3.75ZM2 4.25C1.58579 4.25 1.25 4.58579 1.25 5C1.25 5.41421 1.58579 5.75 2 5.75V4.25ZM13 5H13.75C13.75 4.58579 13.4142 4.25 13 4.25V5ZM12.25 17C12.25 17.4142 12.5858 17.75 13 17.75C13.4142 17.75 13.75 17.4142 13.75 17H12.25ZM9 16.25C8.58579 16.25 8.25 16.5858 8.25 17C8.25 17.4142 8.58579 17.75 9 17.75V16.25ZM15 17.75C15.4142 17.75 15.75 17.4142 15.75 17C15.75 16.5858 15.4142 16.25 15 16.25V17.75ZM19 16.25C18.5858 16.25 18.25 16.5858 18.25 17C18.25 17.4142 18.5858 17.75 19 17.75V16.25ZM21 17V17.75C21.4142 17.75 21.75 17.4142 21.75 17H21ZM21 11H21.75C21.75 10.5858 21.4142 10.25 21 10.25V11ZM13 10.25C12.5858 10.25 12.25 10.5858 12.25 11C12.25 11.4142 12.5858 11.75 13 11.75V10.25ZM13 5.25C12.5858 5.25 12.25 5.58579 12.25 6C12.25 6.41421 12.5858 6.75 13 6.75V5.25ZM18 6L18.6431 5.61413C18.5076 5.38822 18.2634 5.25 18 5.25V6ZM20.3569 11.3859C20.57 11.7411 21.0307 11.8562 21.3859 11.6431C21.7411 11.43 21.8562 10.9693 21.6431 10.6141L20.3569 11.3859ZM5 17V16.25H3V17V17.75H5V17ZM3 17H3.75V13H3H2.25V17H3ZM2 5V5.75H13V5V4.25H2V5ZM13 5H12.25V17H13H13.75V5H13ZM9 17V17.75H15V17V16.25H9V17ZM19 17V17.75H21V17V16.25H19V17ZM21 17H21.75V11H21H20.25V17H21ZM21 11V10.25H13V11V11.75H21V11ZM13 6V6.75H18V6V5.25H13V6ZM18 6L17.3569 6.38587L20.3569 11.3859L21 11L21.6431 10.6141L18.6431 5.61413L18 6Z"
                    fill="#1D1D20"
                  ></path>{" "}
                  <path
                    d="M3 9H7"
                    stroke="#1D1D20"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                Sẵn hàng
              </button>{" "}
              {/* create_at sort */}
              <button
                type="button"
                className={`btn-filter button__filter-parent ${
                  sortBy === "created_at" ? "active" : ""
                }`}
                onClick={() => setSortBy("created_at")}
              >
                <svg
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clip-path="url(#clip0_5423_467)">
                    <path
                      d="M4 19C4 19.5304 4.21071 20.0391 4.58579 20.4142C4.96086 20.7893 5.46957 21 6 21C6.53043 21 7.03914 20.7893 7.41421 20.4142C7.78929 20.0391 8 19.5304 8 19C8 18.4696 7.78929 17.9609 7.41421 17.5858C7.03914 17.2107 6.53043 17 6 17C5.46957 17 4.96086 17.2107 4.58579 17.5858C4.21071 17.9609 4 18.4696 4 19Z"
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>{" "}
                    <path
                      d="M9.5 17H6V3H4"
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>{" "}
                    <path
                      d="M6 5L20 6L19.385 10.302M12.5 13H6"
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>{" "}
                    <path
                      d="M17.8 20.817L15.628 21.955C15.5635 21.9886 15.491 22.0035 15.4186 21.9982C15.3461 21.993 15.2765 21.9677 15.2176 21.9251C15.1587 21.8826 15.1127 21.8245 15.0849 21.7574C15.0571 21.6903 15.0485 21.6167 15.06 21.545L15.475 19.134L13.718 17.427C13.6656 17.3763 13.6284 17.3119 13.6108 17.2411C13.5933 17.1703 13.5959 17.096 13.6186 17.0267C13.6412 16.9573 13.6829 16.8957 13.7388 16.8489C13.7948 16.8021 13.8627 16.772 13.935 16.762L16.363 16.41L17.449 14.217C17.4815 14.1517 17.5315 14.0967 17.5935 14.0583C17.6556 14.0199 17.7271 13.9995 17.8 13.9995C17.8729 13.9995 17.9444 14.0199 18.0065 14.0583C18.0685 14.0967 18.1185 14.1517 18.151 14.217L19.237 16.41L21.665 16.762C21.737 16.7724 21.8047 16.8027 21.8605 16.8495C21.9162 16.8964 21.9577 16.9579 21.9802 17.027C22.0028 17.0962 22.0056 17.1704 21.9882 17.241C21.9709 17.3117 21.9341 17.3761 21.882 17.427L20.125 19.134L20.539 21.544C20.5514 21.6159 20.5435 21.6898 20.516 21.7573C20.4885 21.8249 20.4426 21.8834 20.3836 21.9262C20.3245 21.969 20.2547 21.9944 20.1819 21.9995C20.1092 22.0046 20.0364 21.9892 19.972 21.955L17.8 20.817Z"
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </g>{" "}
                  <defs>
                    <clipPath id="clip0_5423_467">
                      <rect width={24} height={24} fill="white"></rect>
                    </clipPath>
                  </defs>
                </svg>
                Hàng mới về
              </button>{" "}
              <div className="filter-wrapper filter-price">
                <button className="btn-filter button__filter-parent">
                  <svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="icon"
                  >
                    <circle
                      cx={12}
                      cy={12}
                      r={9}
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></circle>{" "}
                    <path
                      d="M11.6847 14.3686C11.2562 14.3686 10.8726 14.2585 10.5341 14.0384C10.1955 13.8182 9.92803 13.4986 9.73153 13.0795C9.53504 12.6605 9.43679 12.1515 9.43679 11.5526C9.43679 10.9465 9.53622 10.4351 9.73509 10.0185C9.93632 9.59943 10.2074 9.28338 10.5483 9.07031C10.8892 8.85488 11.2692 8.74716 11.6882 8.74716C12.0078 8.74716 12.2706 8.80161 12.4766 8.91051C12.6825 9.01705 12.8459 9.14607 12.9666 9.29759C13.0874 9.44673 13.1809 9.58759 13.2472 9.72017H13.3004V7H14.5895V14.2727H13.3253V13.4134H13.2472C13.1809 13.5459 13.085 13.6868 12.9595 13.8359C12.834 13.9827 12.6683 14.1082 12.4624 14.2124C12.2564 14.3165 11.9972 14.3686 11.6847 14.3686ZM12.0433 13.3139C12.3156 13.3139 12.5476 13.2405 12.7393 13.0938C12.9311 12.9446 13.0767 12.7375 13.1761 12.4723C13.2756 12.2072 13.3253 11.8982 13.3253 11.5455C13.3253 11.1927 13.2756 10.8861 13.1761 10.6257C13.0791 10.3653 12.9347 10.1629 12.7429 10.0185C12.5535 9.87405 12.3203 9.80185 12.0433 9.80185C11.7569 9.80185 11.5178 9.87642 11.326 10.0256C11.1342 10.1747 10.9898 10.3807 10.8928 10.6435C10.7957 10.9063 10.7472 11.2069 10.7472 11.5455C10.7472 11.8864 10.7957 12.1906 10.8928 12.4581C10.9922 12.7232 11.1378 12.9328 11.3295 13.0866C11.5237 13.2382 11.7616 13.3139 12.0433 13.3139ZM11.8587 8.4098V7.59659H15.2607V8.4098H11.8587Z"
                      fill="#1D1D20"
                    ></path>{" "}
                    <path
                      d="M9 15.2614H15.3033V16.2727H9L9 15.2614Z"
                      fill="#1D1D20"
                    ></path>
                  </svg>
                  Xem theo giá
                </button>{" "}
                <div className="list-filter-child">
                  <p className="price-title">
                    Hãy chọn mức giá phù hợp với bạn
                  </p>{" "}
                  <div className="price-filter-range">
                    <div className="range-header">
                      <div className="input-price">
                        <div className="price-filter" data-v-bfe8053a="">
                          <div className="price-input-group" data-v-bfe8053a="">
                            <div className="input-wrapper" data-v-bfe8053a="">
                              <input
                                id="min-price"
                                type="text"
                                defaultValue=""
                                className="price-input"
                                data-v-bfe8053a=""
                              />{" "}
                              <span
                                className="currency-suffix"
                                data-v-bfe8053a=""
                              >
                                .000đ
                              </span>
                            </div>
                          </div>
                          -
                          <div className="price-input-group" data-v-bfe8053a="">
                            <div className="input-wrapper" data-v-bfe8053a="">
                              <input
                                id="max-price"
                                type="text"
                                value="100.000"
                                className="price-input"
                                data-v-bfe8053a=""
                              />{" "}
                              <span
                                className="currency-suffix"
                                data-v-bfe8053a=""
                              >
                                .000đ
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>{" "}
                    <div
                      className="vue-slider vue-slider-ltr"
                      style={{
                        padding: "12px 0px",
                        width: "auto",
                        height: "8px",
                      }}
                    >
                      <div className="vue-slider-rail">
                        <div
                          className="vue-slider-process"
                          style={{
                            height: "100%",
                            top: "0px",
                            left: "0%",
                            width: "100%",
                            transitionProperty: "width, left",
                            transitionDuration: "0.5s",
                            backgroundColor: "rgb(215, 16, 8)",
                          }}
                        ></div>
                        <div
                          aria-valuetext={0}
                          className="vue-slider-dot vue-slider-dot-hover"
                          role="slider"
                          aria-valuenow={0}
                          aria-valuemin={0}
                          aria-valuemax={39000000}
                          aria-orientation="horizontal"
                          tabIndex={0}
                          style={{
                            width: "24px",
                            height: "24px",
                            transform: "translate(-50%, -50%)",
                            top: "50%",
                            left: "0%",
                            transition: "left 0.5s",
                          }}
                        >
                          <div className="vue-slider-dot-handle"></div>
                          <div className="vue-slider-dot-tooltip vue-slider-dot-tooltip-top">
                            <div className="vue-slider-dot-tooltip-inner vue-slider-dot-tooltip-inner-top">
                              <span className="vue-slider-dot-tooltip-text">
                                0
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="vue-slider-dot vue-slider-dot-hover"
                          tabIndex={0}
                          style={{
                            width: "24px",
                            height: "24px",
                            transform: "translate(-50%, -50%)",
                            top: "50%",
                            left: "100%",
                            transition: "left 0.5s",
                          }}
                        >
                          <div className="vue-slider-dot-handle"></div>
                          <div className="vue-slider-dot-tooltip vue-slider-dot-tooltip-top">
                            <div className="vue-slider-dot-tooltip-inner vue-slider-dot-tooltip-inner-top">
                              <span className="vue-slider-dot-tooltip-text">
                                39000000
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="show btn-filter-group">
                    <button className="button button__filter-children-close is-small is-danger is-light">
                      Đóng
                    </button>{" "}
                    <button className="button button__filter-children-submit is-small is-danger submit">
                      Xem kết quả
                    </button>
                  </div>
                </div>
              </div>{" "}
              <div
                className="filter-wrapper outside"
                style={{ display: "none" }}
              >
                <button className="btn-filter button__filter-parent">
                  Hãng sản xuất
                  <svg
                    width={14}
                    height={8}
                    viewBox="0 0 14 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 1L7 7L13 1"
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>{" "}
                  <span
                    className="icon tooltip-filter"
                    style={{ display: "none" }}
                  >
                    <svg
                      width={18}
                      height={18}
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx={9}
                        cy={9}
                        r="7.5"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></circle>{" "}
                      <path
                        d="M8.9999 5.66667H9.00824"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>{" "}
                      <path
                        d="M8.1665 9H8.99984V12.3333H9.83317"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </span>
                </button>{" "}
                <div
                  data-index="0"
                  data-key="phone_accessory_brands"
                  className="list-filter-child"
                >
                  <ul>
                    <li>
                      <button className="btn-filter btn-filter-item button__filter-children">
                        DJI
                        <span
                          className="icon tooltip-filter"
                          style={{ display: "none" }}
                        >
                          <svg
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx={9}
                              cy={9}
                              r="7.5"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></circle>{" "}
                            <path
                              d="M8.9999 5.66667H9.00824"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>{" "}
                            <path
                              d="M8.1665 9H8.99984V12.3333H9.83317"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </button>
                    </li>
                  </ul>{" "}
                  <div className="btn-filter-group show">
                    <button className="button button__filter-children-close is-small is-danger is-light">
                      Đóng
                    </button>{" "}
                    <button className="button button__filter-children-submit is-small is-danger submit">
                      Xem kết quả
                    </button>
                  </div>
                </div>
              </div>
              <div className="filter-wrapper outside">
                <button className="btn-filter button__filter-parent active">
                  Tính năng
                  <svg
                    width={14}
                    height={8}
                    viewBox="0 0 14 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 1L7 7L13 1"
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>{" "}
                  <span
                    className="icon tooltip-filter"
                    style={{ display: "none" }}
                  >
                    <svg
                      width={18}
                      height={18}
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx={9}
                        cy={9}
                        r="7.5"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></circle>{" "}
                      <path
                        d="M8.9999 5.66667H9.00824"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>{" "}
                      <path
                        d="M8.1665 9H8.99984V12.3333H9.83317"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </span>
                </button>{" "}
                <div
                  data-index="1"
                  data-key="robot_hut_bui_tinh_nang"
                  className="list-filter-child"
                >
                  <ul>
                    <li>
                      <button className="btn-filter btn-filter-item button__filter-children active">
                        Hỗ trợ tường ảo
                        <span className="icon tooltip-filter">
                          <svg
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx={9}
                              cy={9}
                              r="7.5"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></circle>{" "}
                            <path
                              d="M8.9999 5.66667H9.00824"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>{" "}
                            <path
                              d="M8.1665 9H8.99984V12.3333H9.83317"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </button>
                    </li>
                  </ul>{" "}
                  <div className="btn-filter-group show">
                    <button className="button button__filter-children-close is-small is-danger is-light">
                      Đóng
                    </button>{" "}
                    <button className="button button__filter-children-submit is-small is-danger submit">
                      Xem kết quả
                    </button>
                  </div>
                </div>
              </div>
              <div
                className="filter-wrapper outside"
                style={{ display: "none" }}
              >
                <button className="btn-filter button__filter-parent">
                  Công suất
                  <svg
                    width={14}
                    height={8}
                    viewBox="0 0 14 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 1L7 7L13 1"
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>{" "}
                  <span
                    className="icon tooltip-filter"
                    style={{ display: "none" }}
                  >
                    <svg
                      width={18}
                      height={18}
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx={9}
                        cy={9}
                        r="7.5"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></circle>{" "}
                      <path
                        d="M8.9999 5.66667H9.00824"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>{" "}
                      <path
                        d="M8.1665 9H8.99984V12.3333H9.83317"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </span>
                </button>{" "}
                <div
                  data-index="2"
                  data-key="robot_cong_suat"
                  className="list-filter-child"
                >
                  <ul>
                    <li>
                      <button className="btn-filter btn-filter-item button__filter-children">
                        Dưới 1000W
                        <span
                          className="icon tooltip-filter"
                          style={{ display: "none" }}
                        >
                          <svg
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx={9}
                              cy={9}
                              r="7.5"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></circle>{" "}
                            <path
                              d="M8.9999 5.66667H9.00824"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>{" "}
                            <path
                              d="M8.1665 9H8.99984V12.3333H9.83317"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </button>
                    </li>
                  </ul>{" "}
                  <div className="btn-filter-group show">
                    <button className="button button__filter-children-close is-small is-danger is-light">
                      Đóng
                    </button>{" "}
                    <button className="button button__filter-children-submit is-small is-danger submit">
                      Xem kết quả
                    </button>
                  </div>
                </div>
              </div>
              <div className="filter-wrapper outside">
                <button className="btn-filter button__filter-parent">
                  Lực hút
                  <svg
                    width={14}
                    height={8}
                    viewBox="0 0 14 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 1L7 7L13 1"
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>{" "}
                  <span
                    className="icon tooltip-filter"
                    style={{ display: "none" }}
                  >
                    <svg
                      width={18}
                      height={18}
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx={9}
                        cy={9}
                        r="7.5"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></circle>{" "}
                      <path
                        d="M8.9999 5.66667H9.00824"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>{" "}
                      <path
                        d="M8.1665 9H8.99984V12.3333H9.83317"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </span>
                </button>{" "}
                <div
                  data-index="3"
                  data-key="robot_luc_hut_filter"
                  className="list-filter-child right"
                >
                  <ul>
                    <li>
                      <button className="btn-filter btn-filter-item button__filter-children">
                        Trên 10000pa
                        <span
                          className="icon tooltip-filter"
                          style={{ display: "none" }}
                        >
                          <svg
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx={9}
                              cy={9}
                              r="7.5"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></circle>{" "}
                            <path
                              d="M8.9999 5.66667H9.00824"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>{" "}
                            <path
                              d="M8.1665 9H8.99984V12.3333H9.83317"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </button>
                    </li>
                    <li>
                      <button className="btn-filter btn-filter-item button__filter-children">
                        Từ 5001 - 10000pa
                        <span
                          className="icon tooltip-filter"
                          style={{ display: "none" }}
                        >
                          <svg
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx={9}
                              cy={9}
                              r="7.5"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></circle>{" "}
                            <path
                              d="M8.9999 5.66667H9.00824"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>{" "}
                            <path
                              d="M8.1665 9H8.99984V12.3333H9.83317"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </button>
                    </li>
                    <li>
                      <button className="btn-filter btn-filter-item button__filter-children">
                        Từ 2001 - 5000pa
                        <span
                          className="icon tooltip-filter"
                          style={{ display: "none" }}
                        >
                          <svg
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx={9}
                              cy={9}
                              r="7.5"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></circle>{" "}
                            <path
                              d="M8.9999 5.66667H9.00824"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>{" "}
                            <path
                              d="M8.1665 9H8.99984V12.3333H9.83317"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </button>
                    </li>
                    <li>
                      <button className="btn-filter btn-filter-item button__filter-children">
                        Dưới 1000pa
                        <span
                          className="icon tooltip-filter"
                          style={{ display: "none" }}
                        >
                          <svg
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx={9}
                              cy={9}
                              r="7.5"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></circle>{" "}
                            <path
                              d="M8.9999 5.66667H9.00824"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>{" "}
                            <path
                              d="M8.1665 9H8.99984V12.3333H9.83317"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </button>
                    </li>
                  </ul>{" "}
                  <div className="btn-filter-group show">
                    <button className="button button__filter-children-close is-small is-danger is-light">
                      Đóng
                    </button>{" "}
                    <button className="button button__filter-children-submit is-small is-danger submit">
                      Xem kết quả
                    </button>
                  </div>
                </div>
              </div>
              <div className="filter-wrapper outside">
                <button className="btn-filter button__filter-parent">
                  Diện tích sử dụng
                  <svg
                    width={14}
                    height={8}
                    viewBox="0 0 14 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 1L7 7L13 1"
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>{" "}
                  <span
                    className="icon tooltip-filter"
                    style={{ display: "none" }}
                  >
                    <svg
                      width={18}
                      height={18}
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx={9}
                        cy={9}
                        r="7.5"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></circle>{" "}
                      <path
                        d="M8.9999 5.66667H9.00824"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>{" "}
                      <path
                        d="M8.1665 9H8.99984V12.3333H9.83317"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </span>
                </button>{" "}
                <div
                  data-index="4"
                  data-key="robot_dien_tich_su_dung"
                  className="list-filter-child right"
                >
                  <ul>
                    <li>
                      <button className="btn-filter btn-filter-item button__filter-children">
                        Từ 201m2 - 300m2
                        <span
                          className="icon tooltip-filter"
                          style={{ display: "none" }}
                        >
                          <svg
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx={9}
                              cy={9}
                              r="7.5"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></circle>{" "}
                            <path
                              d="M8.9999 5.66667H9.00824"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>{" "}
                            <path
                              d="M8.1665 9H8.99984V12.3333H9.83317"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </button>
                    </li>
                    <li>
                      <button className="btn-filter btn-filter-item button__filter-children">
                        Từ 300m2 trở lên
                        <span
                          className="icon tooltip-filter"
                          style={{ display: "none" }}
                        >
                          <svg
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx={9}
                              cy={9}
                              r="7.5"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></circle>{" "}
                            <path
                              d="M8.9999 5.66667H9.00824"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>{" "}
                            <path
                              d="M8.1665 9H8.99984V12.3333H9.83317"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </button>
                    </li>
                    <li>
                      <button className="btn-filter btn-filter-item button__filter-children">
                        Từ 101m2 - 200m2
                        <span
                          className="icon tooltip-filter"
                          style={{ display: "none" }}
                        >
                          <svg
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx={9}
                              cy={9}
                              r="7.5"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></circle>{" "}
                            <path
                              d="M8.9999 5.66667H9.00824"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>{" "}
                            <path
                              d="M8.1665 9H8.99984V12.3333H9.83317"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </button>
                    </li>
                    <li>
                      <button className="btn-filter btn-filter-item button__filter-children">
                        Từ 50 - 100m2
                        <span
                          className="icon tooltip-filter"
                          style={{ display: "none" }}
                        >
                          <svg
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx={9}
                              cy={9}
                              r="7.5"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></circle>{" "}
                            <path
                              d="M8.9999 5.66667H9.00824"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>{" "}
                            <path
                              d="M8.1665 9H8.99984V12.3333H9.83317"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </button>
                    </li>
                  </ul>{" "}
                  <div className="btn-filter-group show">
                    <button className="button button__filter-children-close is-small is-danger is-light">
                      Đóng
                    </button>{" "}
                    <button className="button button__filter-children-submit is-small is-danger submit">
                      Xem kết quả
                    </button>
                  </div>
                </div>
              </div>
              <div className="filter-wrapper outside">
                <button className="btn-filter button__filter-parent">
                  Chức năng
                  <svg
                    width={14}
                    height={8}
                    viewBox="0 0 14 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 1L7 7L13 1"
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>{" "}
                  <span
                    className="icon tooltip-filter"
                    style={{ display: "none" }}
                  >
                    <svg
                      width={18}
                      height={18}
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx={9}
                        cy={9}
                        r="7.5"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></circle>{" "}
                      <path
                        d="M8.9999 5.66667H9.00824"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>{" "}
                      <path
                        d="M8.1665 9H8.99984V12.3333H9.83317"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </span>
                </button>{" "}
                <div
                  data-index="5"
                  data-key="robot_chuc_nang"
                  className="list-filter-child right"
                >
                  <ul>
                    <li>
                      <button className="btn-filter btn-filter-item button__filter-children">
                        Hút bụi lau sàn
                        <span
                          className="icon tooltip-filter"
                          style={{ display: "none" }}
                        >
                          <svg
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx={9}
                              cy={9}
                              r="7.5"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></circle>{" "}
                            <path
                              d="M8.9999 5.66667H9.00824"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>{" "}
                            <path
                              d="M8.1665 9H8.99984V12.3333H9.83317"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </button>
                    </li>
                    <li>
                      <button className="btn-filter btn-filter-item button__filter-children">
                        Hút bụi
                        <span
                          className="icon tooltip-filter"
                          style={{ display: "none" }}
                        >
                          <svg
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx={9}
                              cy={9}
                              r="7.5"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></circle>{" "}
                            <path
                              d="M8.9999 5.66667H9.00824"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>{" "}
                            <path
                              d="M8.1665 9H8.99984V12.3333H9.83317"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </button>
                    </li>
                  </ul>{" "}
                  <div className="btn-filter-group show">
                    <button className="button button__filter-children-close is-small is-danger is-light">
                      Đóng
                    </button>{" "}
                    <button className="button button__filter-children-submit is-small is-danger submit">
                      Xem kết quả
                    </button>
                  </div>
                </div>
              </div>
              <div
                className="filter-wrapper outside"
                style={{ display: "none" }}
              >
                <button className="btn-filter button__filter-parent">
                  Loại máy
                  <svg
                    width={14}
                    height={8}
                    viewBox="0 0 14 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 1L7 7L13 1"
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>{" "}
                  <span
                    className="icon tooltip-filter"
                    style={{ display: "none" }}
                  >
                    <svg
                      width={18}
                      height={18}
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx={9}
                        cy={9}
                        r="7.5"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></circle>{" "}
                      <path
                        d="M8.9999 5.66667H9.00824"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>{" "}
                      <path
                        d="M8.1665 9H8.99984V12.3333H9.83317"
                        stroke="#71717A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </span>
                </button>{" "}
                <div
                  data-index="6"
                  data-key="mhbct_loaimay"
                  className="list-filter-child"
                >
                  <ul>
                    <li>
                      <button className="btn-filter btn-filter-item button__filter-children">
                        Không dây
                        <span
                          className="icon tooltip-filter"
                          style={{ display: "none" }}
                        >
                          <svg
                            width={18}
                            height={18}
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle
                              cx={9}
                              cy={9}
                              r="7.5"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></circle>{" "}
                            <path
                              d="M8.9999 5.66667H9.00824"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>{" "}
                            <path
                              d="M8.1665 9H8.99984V12.3333H9.83317"
                              stroke="#71717A"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </button>
                    </li>
                  </ul>{" "}
                  <div className="btn-filter-group show">
                    <button className="button button__filter-children-close is-small is-danger is-light">
                      Đóng
                    </button>{" "}
                    <button className="button button__filter-children-submit is-small is-danger submit">
                      Xem kết quả
                    </button>
                  </div>
                </div>
              </div>
            </div>{" "}
            <div>
              <div className="filter-sort__title">Đang lọc theo</div>{" "}
              <div className="filter-sort__list-filter filtered">
                <button className="btn-filter active">
                  Tính năng:
                  <span className="item-filtered">
                    <span className="item-value-filter">
                      &nbsp;Hỗ trợ tường ảo &nbsp;
                    </span>
                  </span>{" "}
                  <svg
                    width={20}
                    height={20}
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width={20} height={20} rx={10} fill="#E4E4E7"></rect>{" "}
                    <path
                      d="M13.3332 6.66669L6.6665 13.3334"
                      stroke="#1D1D20"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>{" "}
                    <path
                      d="M6.6665 6.66669L13.3332 13.3334"
                      stroke="#1D1D20"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </button>{" "}
                <button className="btn-filter reset">Bỏ chọn tất cả</button>
              </div>
            </div>
          </div>{" "}
          <div className="clear" style={{ paddingTop: "0px" }}></div>{" "}
          <div className="hard-filter-mobile">
            <div className="filter-sort__list-filter">
              <button className="btn-filter button__filter-parent">
                <svg
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="icon"
                >
                  <circle
                    cx={7}
                    cy={17}
                    r={2}
                    stroke="#1D1D20"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></circle>{" "}
                  <circle
                    cx={17}
                    cy={17}
                    r={2}
                    stroke="#1D1D20"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></circle>{" "}
                  <path
                    d="M5 17.75C5.41421 17.75 5.75 17.4142 5.75 17C5.75 16.5858 5.41421 16.25 5 16.25V17.75ZM3 17H2.25C2.25 17.4142 2.58579 17.75 3 17.75V17ZM3.75 13C3.75 12.5858 3.41421 12.25 3 12.25C2.58579 12.25 2.25 12.5858 2.25 13H3.75ZM2 4.25C1.58579 4.25 1.25 4.58579 1.25 5C1.25 5.41421 1.58579 5.75 2 5.75V4.25ZM13 5H13.75C13.75 4.58579 13.4142 4.25 13 4.25V5ZM12.25 17C12.25 17.4142 12.5858 17.75 13 17.75C13.4142 17.75 13.75 17.4142 13.75 17H12.25ZM9 16.25C8.58579 16.25 8.25 16.5858 8.25 17C8.25 17.4142 8.58579 17.75 9 17.75V16.25ZM15 17.75C15.4142 17.75 15.75 17.4142 15.75 17C15.75 16.5858 15.4142 16.25 15 16.25V17.75ZM19 16.25C18.5858 16.25 18.25 16.5858 18.25 17C18.25 17.4142 18.5858 17.75 19 17.75V16.25ZM21 17V17.75C21.4142 17.75 21.75 17.4142 21.75 17H21ZM21 11H21.75C21.75 10.5858 21.4142 10.25 21 10.25V11ZM13 10.25C12.5858 10.25 12.25 10.5858 12.25 11C12.25 11.4142 12.5858 11.75 13 11.75V10.25ZM13 5.25C12.5858 5.25 12.25 5.58579 12.25 6C12.25 6.41421 12.5858 6.75 13 6.75V5.25ZM18 6L18.6431 5.61413C18.5076 5.38822 18.2634 5.25 18 5.25V6ZM20.3569 11.3859C20.57 11.7411 21.0307 11.8562 21.3859 11.6431C21.7411 11.43 21.8562 10.9693 21.6431 10.6141L20.3569 11.3859ZM5 17V16.25H3V17V17.75H5V17ZM3 17H3.75V13H3H2.25V17H3ZM2 5V5.75H13V5V4.25H2V5ZM13 5H12.25V17H13H13.75V5H13ZM9 17V17.75H15V17V16.25H9V17ZM19 17V17.75H21V17V16.25H19V17ZM21 17H21.75V11H21H20.25V17H21ZM21 11V10.25H13V11V11.75H21V11ZM13 6V6.75H18V6V5.25H13V6ZM18 6L17.3569 6.38587L20.3569 11.3859L21 11L21.6431 10.6141L18.6431 5.61413L18 6Z"
                    fill="#1D1D20"
                  ></path>{" "}
                  <path
                    d="M3 9H7"
                    stroke="#1D1D20"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                Sẵn hàng
              </button>{" "}
              <div className="filter-wrapper filter-price">
                <button className="btn-filter button__filter-parent">
                  <svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="icon"
                  >
                    <circle
                      cx={12}
                      cy={12}
                      r={9}
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></circle>{" "}
                    <path
                      d="M11.6847 14.3686C11.2562 14.3686 10.8726 14.2585 10.5341 14.0384C10.1955 13.8182 9.92803 13.4986 9.73153 13.0795C9.53504 12.6605 9.43679 12.1515 9.43679 11.5526C9.43679 10.9465 9.53622 10.4351 9.73509 10.0185C9.93632 9.59943 10.2074 9.28338 10.5483 9.07031C10.8892 8.85488 11.2692 8.74716 11.6882 8.74716C12.0078 8.74716 12.2706 8.80161 12.4766 8.91051C12.6825 9.01705 12.8459 9.14607 12.9666 9.29759C13.0874 9.44673 13.1809 9.58759 13.2472 9.72017H13.3004V7H14.5895V14.2727H13.3253V13.4134H13.2472C13.1809 13.5459 13.085 13.6868 12.9595 13.8359C12.834 13.9827 12.6683 14.1082 12.4624 14.2124C12.2564 14.3165 11.9972 14.3686 11.6847 14.3686ZM12.0433 13.3139C12.3156 13.3139 12.5476 13.2405 12.7393 13.0938C12.9311 12.9446 13.0767 12.7375 13.1761 12.4723C13.2756 12.2072 13.3253 11.8982 13.3253 11.5455C13.3253 11.1927 13.2756 10.8861 13.1761 10.6257C13.0791 10.3653 12.9347 10.1629 12.7429 10.0185C12.5535 9.87405 12.3203 9.80185 12.0433 9.80185C11.7569 9.80185 11.5178 9.87642 11.326 10.0256C11.1342 10.1747 10.9898 10.3807 10.8928 10.6435C10.7957 10.9063 10.7472 11.2069 10.7472 11.5455C10.7472 11.8864 10.7957 12.1906 10.8928 12.4581C10.9922 12.7232 11.1378 12.9328 11.3295 13.0866C11.5237 13.2382 11.7616 13.3139 12.0433 13.3139ZM11.8587 8.4098V7.59659H15.2607V8.4098H11.8587Z"
                      fill="#1D1D20"
                    ></path>{" "}
                    <path
                      d="M9 15.2614H15.3033V16.2727H9L9 15.2614Z"
                      fill="#1D1D20"
                    ></path>
                  </svg>
                  Xem theo giá
                </button>{" "}
                <div className="list-filter-child">
                  <p className="price-title">
                    Hãy chọn mức giá phù hợp với bạn
                  </p>{" "}
                  <div className="price-filter-range">
                    <div className="range-header">
                      <div className="input-price">
                        <div className="price-filter" data-v-bfe8053a="">
                          <div className="price-input-group" data-v-bfe8053a="">
                            <div className="input-wrapper" data-v-bfe8053a="">
                              <input
                                id="min-price"
                                type="text"
                                defaultValue=""
                                className="price-input"
                                data-v-bfe8053a=""
                              />{" "}
                              <span
                                className="currency-suffix"
                                data-v-bfe8053a=""
                              >
                                .000đ
                              </span>
                            </div>
                          </div>
                          -
                          <div className="price-input-group" data-v-bfe8053a="">
                            <div className="input-wrapper" data-v-bfe8053a="">
                              <input
                                id="max-price"
                                type="text"
                                value="100.000"
                                className="price-input"
                                data-v-bfe8053a=""
                              />{" "}
                              <span
                                className="currency-suffix"
                                data-v-bfe8053a=""
                              >
                                .000đ
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>{" "}
                    <div
                      className="vue-slider vue-slider-ltr"
                      style={{
                        padding: "12px 0px",
                        width: "auto",
                        height: "8px",
                      }}
                    >
                      <div className="vue-slider-rail">
                        <div
                          className="vue-slider-process"
                          style={{
                            height: "100%",
                            top: "0px",
                            left: "0%",
                            width: "100%",
                            transitionProperty: "width, left",
                            transitionDuration: "0.5s",
                            backgroundColor: "rgb(215, 16, 8)",
                          }}
                        ></div>
                        <div
                          className="vue-slider-dot vue-slider-dot-hover"
                          tabIndex={0}
                          style={{
                            width: "24px",
                            height: "24px",
                            transform: "translate(-50%, -50%)",
                            top: "50%",
                            left: "0%",
                            transition: "left 0.5s",
                          }}
                        >
                          <div className="vue-slider-dot-handle"></div>
                          <div className="vue-slider-dot-tooltip vue-slider-dot-tooltip-top">
                            <div className="vue-slider-dot-tooltip-inner vue-slider-dot-tooltip-inner-top">
                              <span className="vue-slider-dot-tooltip-text">
                                0
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="vue-slider-dot vue-slider-dot-hover"
                          tabIndex={0}
                          style={{
                            width: "24px",
                            height: "24px",
                            transform: "translate(-50%, -50%)",
                            top: "50%",
                            left: "100%",
                            transition: "left 0.5s",
                          }}
                        >
                          <div className="vue-slider-dot-handle"></div>
                          <div className="vue-slider-dot-tooltip vue-slider-dot-tooltip-top">
                            <div className="vue-slider-dot-tooltip-inner vue-slider-dot-tooltip-inner-top">
                              <span className="vue-slider-dot-tooltip-text">
                                39000000
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="show btn-filter-group">
                    <button className="button button__filter-children-close is-small is-danger is-light">
                      Đóng
                    </button>{" "}
                    <button className="button button__filter-children-submit is-small is-danger submit">
                      Xem kết quả
                    </button>
                  </div>
                </div>
              </div>{" "}
              <button className="btn-filter button__filter-parent">
                <svg
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clip-path="url(#clip0_5423_467)">
                    <path
                      d="M4 19C4 19.5304 4.21071 20.0391 4.58579 20.4142C4.96086 20.7893 5.46957 21 6 21C6.53043 21 7.03914 20.7893 7.41421 20.4142C7.78929 20.0391 8 19.5304 8 19C8 18.4696 7.78929 17.9609 7.41421 17.5858C7.03914 17.2107 6.53043 17 6 17C5.46957 17 4.96086 17.2107 4.58579 17.5858C4.21071 17.9609 4 18.4696 4 19Z"
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>{" "}
                    <path
                      d="M9.5 17H6V3H4"
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>{" "}
                    <path
                      d="M6 5L20 6L19.385 10.302M12.5 13H6"
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>{" "}
                    <path
                      d="M17.8 20.817L15.628 21.955C15.5635 21.9886 15.491 22.0035 15.4186 21.9982C15.3461 21.993 15.2765 21.9677 15.2176 21.9251C15.1587 21.8826 15.1127 21.8245 15.0849 21.7574C15.0571 21.6903 15.0485 21.6167 15.06 21.545L15.475 19.134L13.718 17.427C13.6656 17.3763 13.6284 17.3119 13.6108 17.2411C13.5933 17.1703 13.5959 17.096 13.6186 17.0267C13.6412 16.9573 13.6829 16.8957 13.7388 16.8489C13.7948 16.8021 13.8627 16.772 13.935 16.762L16.363 16.41L17.449 14.217C17.4815 14.1517 17.5315 14.0967 17.5935 14.0583C17.6556 14.0199 17.7271 13.9995 17.8 13.9995C17.8729 13.9995 17.9444 14.0199 18.0065 14.0583C18.0685 14.0967 18.1185 14.1517 18.151 14.217L19.237 16.41L21.665 16.762C21.737 16.7724 21.8047 16.8027 21.8605 16.8495C21.9162 16.8964 21.9577 16.9579 21.9802 17.027C22.0028 17.0962 22.0056 17.1704 21.9882 17.241C21.9709 17.3117 21.9341 17.3761 21.882 17.427L20.125 19.134L20.539 21.544C20.5514 21.6159 20.5435 21.6898 20.516 21.7573C20.4885 21.8249 20.4426 21.8834 20.3836 21.9262C20.3245 21.969 20.2547 21.9944 20.1819 21.9995C20.1092 22.0046 20.0364 21.9892 19.972 21.955L17.8 20.817Z"
                      stroke="#1D1D20"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </g>{" "}
                  <defs>
                    <clipPath id="clip0_5423_467">
                      <rect width={24} height={24} fill="white"></rect>
                    </clipPath>
                  </defs>
                </svg>
                Hàng mới về
              </button>
            </div>
          </div>{" "}
          <div id="modalFilter" className="modal">
            <div className="modal-background"></div>{" "}
            <div className="modal-card">
              <header className="modal-card-head">
                <button className="btnn">
                  <svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M18 6L6 18"
                      stroke="#FFF"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>{" "}
                    <path
                      d="M6 6L18 18"
                      stroke="#FFF"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </button>{" "}
                <p className="modal-card-title">Bộ lọc</p>{" "}
                <button aria-label="close">
                  <svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M18 6L6 18"
                      stroke="#18181B"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>{" "}
                    <path
                      d="M6 6L18 18"
                      stroke="#18181B"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </button>
              </header>{" "}
              <section className="modal-card-body">
                <div className="listFilter">
                  <div className="filter-wrapper filter-price">
                    <div className="is-flex title-filter">
                      <p>Khoảng giá</p>
                    </div>{" "}
                    <div className="price-filter-range">
                      <div className="input-price">
                        <div className="price-filter" data-v-bfe8053a="">
                          <div className="price-input-group" data-v-bfe8053a="">
                            <div className="input-wrapper" data-v-bfe8053a="">
                              <input
                                id="min-price"
                                type="text"
                                defaultValue=""
                                className="price-input"
                                data-v-bfe8053a=""
                              />{" "}
                              <span
                                className="currency-suffix"
                                data-v-bfe8053a=""
                              >
                                .000đ
                              </span>
                            </div>
                          </div>
                          -
                          <div className="price-input-group" data-v-bfe8053a="">
                            <div className="input-wrapper" data-v-bfe8053a="">
                              <input
                                id="max-price"
                                type="text"
                                value="100.000"
                                className="price-input"
                                data-v-bfe8053a=""
                              />{" "}
                              <span
                                className="currency-suffix"
                                data-v-bfe8053a=""
                              >
                                .000đ
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>{" "}
                    <div className="price-filter-range">
                      <div
                        className="vue-slider vue-slider-ltr"
                        style={{
                          padding: "12px 0px",
                          width: "auto",
                          height: "8px",
                        }}
                      >
                        <div className="vue-slider-rail">
                          <div
                            className="vue-slider-process"
                            style={{
                              height: "100%",
                              top: "0px",
                              left: "0%",
                              width: "100%",
                              transitionProperty: "width, left",
                              transitionDuration: "0.5s",
                              backgroundColor: "rgb(215, 16, 8)",
                            }}
                          ></div>
                          <div
                            className="vue-slider-dot vue-slider-dot-hover"
                            tabIndex={0}
                            style={{
                              width: "24px",
                              height: "24px",
                              transform: "translate(-50%, -50%)",
                              top: "50%",
                              left: "0%",
                              transition: "left 0.5s",
                            }}
                          >
                            <div className="vue-slider-dot-handle"></div>
                            <div className="vue-slider-dot-tooltip vue-slider-dot-tooltip-top">
                              <div className="vue-slider-dot-tooltip-inner vue-slider-dot-tooltip-inner-top">
                                <span className="vue-slider-dot-tooltip-text">
                                  0
                                </span>
                              </div>
                            </div>
                          </div>
                          <div
                            className="vue-slider-dot vue-slider-dot-hover"
                            tabIndex={0}
                            style={{
                              width: "24px",
                              height: "24px",
                              transform: "translate(-50%, -50%)",
                              top: "50%",
                              left: "100%",
                              transition: "left 0.5s",
                            }}
                          >
                            <div className="vue-slider-dot-handle"></div>
                            <div className="vue-slider-dot-tooltip vue-slider-dot-tooltip-top">
                              <div className="vue-slider-dot-tooltip-inner vue-slider-dot-tooltip-inner-top">
                                <span className="vue-slider-dot-tooltip-text">
                                  39000000
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="filter-wrapper">
                    <div className="is-flex title-filter">
                      <p>Trạng thái hàng</p>
                    </div>{" "}
                    <ul>
                      <li>
                        <button className="btn-filter btn-filter-item button__filter-child">
                          Sẵn hàng
                        </button>
                      </li>{" "}
                      <li>
                        <button className="btn-filter btn-filter-item button__filter-child">
                          Hàng mới về
                        </button>
                      </li>
                    </ul>
                  </div>{" "}
                  <div className="filter-wrapper">
                    <div className="is-flex title-filter">
                      <p>Tính năng</p>{" "}
                      <span
                        className="icon tooltip-filter"
                        style={{ display: "none" }}
                      >
                        <svg
                          width={18}
                          height={18}
                          viewBox="0 0 18 18"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle
                            cx={9}
                            cy={9}
                            r="7.5"
                            stroke="#71717A"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></circle>{" "}
                          <path
                            d="M8.9999 5.66667H9.00824"
                            stroke="#71717A"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>{" "}
                          <path
                            d="M8.1665 9H8.99984V12.3333H9.83317"
                            stroke="#71717A"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                        </svg>
                      </span>
                    </div>{" "}
                    <ul>
                      <li>
                        <button className="btn-filter btn-filter-item button__filter-child active">
                          Hỗ trợ tường ảo
                          <span className="icon tooltip-filter">
                            <svg
                              width={18}
                              height={18}
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx={9}
                                cy={9}
                                r="7.5"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></circle>{" "}
                              <path
                                d="M8.9999 5.66667H9.00824"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>{" "}
                              <path
                                d="M8.1665 9H8.99984V12.3333H9.83317"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </span>
                        </button>
                      </li>
                      <li>
                        <button className="btn-filter btn-filter-item button__filter-child">
                          Lưu trữ nhiều bản đồ
                          <span
                            className="icon tooltip-filter"
                            style={{ display: "none" }}
                          >
                            <svg
                              width={18}
                              height={18}
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx={9}
                                cy={9}
                                r="7.5"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></circle>{" "}
                              <path
                                d="M8.9999 5.66667H9.00824"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>{" "}
                              <path
                                d="M8.1665 9H8.99984V12.3333H9.83317"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </span>
                        </button>
                      </li>
                      <li>
                        <button className="btn-filter btn-filter-item button__filter-child">
                          Hỗ trợ lau nhà
                          <span className="icon tooltip-filter">
                            <svg
                              width={18}
                              height={18}
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx={9}
                                cy={9}
                                r="7.5"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></circle>{" "}
                              <path
                                d="M8.9999 5.66667H9.00824"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>{" "}
                              <path
                                d="M8.1665 9H8.99984V12.3333H9.83317"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </span>
                        </button>
                      </li>
                      <li>
                        <button className="btn-filter btn-filter-item button__filter-child">
                          Điều khiển qua ứng dụng
                          <span
                            className="icon tooltip-filter"
                            style={{ display: "none" }}
                          >
                            <svg
                              width={18}
                              height={18}
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx={9}
                                cy={9}
                                r="7.5"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></circle>{" "}
                              <path
                                d="M8.9999 5.66667H9.00824"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>{" "}
                              <path
                                d="M8.1665 9H8.99984V12.3333H9.83317"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </span>
                        </button>
                      </li>
                      <li>
                        <button className="btn-filter btn-filter-item button__filter-child">
                          Tự động quay về đế sạc
                          <span className="icon tooltip-filter">
                            <svg
                              width={18}
                              height={18}
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx={9}
                                cy={9}
                                r="7.5"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></circle>{" "}
                              <path
                                d="M8.9999 5.66667H9.00824"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>{" "}
                              <path
                                d="M8.1665 9H8.99984V12.3333H9.83317"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </span>
                        </button>
                      </li>
                      <li>
                        <button className="btn-filter btn-filter-item button__filter-child">
                          Tự động điều chỉnh sức hút
                          <span className="icon tooltip-filter">
                            <svg
                              width={18}
                              height={18}
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx={9}
                                cy={9}
                                r="7.5"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></circle>{" "}
                              <path
                                d="M8.9999 5.66667H9.00824"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>{" "}
                              <path
                                d="M8.1665 9H8.99984V12.3333H9.83317"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </span>
                        </button>
                      </li>
                      <li>
                        <button className="btn-filter btn-filter-item button__filter-child">
                          Chống rối tóc - lông thú
                          <span className="icon tooltip-filter">
                            <svg
                              width={18}
                              height={18}
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx={9}
                                cy={9}
                                r="7.5"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></circle>{" "}
                              <path
                                d="M8.9999 5.66667H9.00824"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>{" "}
                              <path
                                d="M8.1665 9H8.99984V12.3333H9.83317"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </span>
                        </button>
                      </li>
                      <li>
                        <button className="btn-filter btn-filter-item button__filter-child">
                          Làm sạch &amp; diệt khuẩn bằng hơi nước
                          <span
                            className="icon tooltip-filter"
                            style={{ display: "none" }}
                          >
                            <svg
                              width={18}
                              height={18}
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx={9}
                                cy={9}
                                r="7.5"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></circle>{" "}
                              <path
                                d="M8.9999 5.66667H9.00824"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>{" "}
                              <path
                                d="M8.1665 9H8.99984V12.3333H9.83317"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </span>
                        </button>
                      </li>
                      <li>
                        <button className="btn-filter btn-filter-item button__filter-child">
                          Lưu trữ một bản đồ
                          <span
                            className="icon tooltip-filter"
                            style={{ display: "none" }}
                          >
                            <svg
                              width={18}
                              height={18}
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx={9}
                                cy={9}
                                r="7.5"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></circle>{" "}
                              <path
                                d="M8.9999 5.66667H9.00824"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>{" "}
                              <path
                                d="M8.1665 9H8.99984V12.3333H9.83317"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </span>
                        </button>
                      </li>
                      <li>
                        <button className="btn-filter btn-filter-item button__filter-child">
                          Tự động hút bụi
                          <span
                            className="icon tooltip-filter"
                            style={{ display: "none" }}
                          >
                            <svg
                              width={18}
                              height={18}
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx={9}
                                cy={9}
                                r="7.5"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></circle>{" "}
                              <path
                                d="M8.9999 5.66667H9.00824"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>{" "}
                              <path
                                d="M8.1665 9H8.99984V12.3333H9.83317"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </span>
                        </button>
                      </li>
                      <li>
                        <button className="btn-filter btn-filter-item button__filter-child">
                          Tự động giặt giẻ
                          <span
                            className="icon tooltip-filter"
                            style={{ display: "none" }}
                          >
                            <svg
                              width={18}
                              height={18}
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx={9}
                                cy={9}
                                r="7.5"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></circle>{" "}
                              <path
                                d="M8.9999 5.66667H9.00824"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>{" "}
                              <path
                                d="M8.1665 9H8.99984V12.3333H9.83317"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </span>
                        </button>
                      </li>
                      <li>
                        <button className="btn-filter btn-filter-item button__filter-child">
                          Tự động sấy giẻ
                          <span
                            className="icon tooltip-filter"
                            style={{ display: "none" }}
                          >
                            <svg
                              width={18}
                              height={18}
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx={9}
                                cy={9}
                                r="7.5"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></circle>{" "}
                              <path
                                d="M8.9999 5.66667H9.00824"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>{" "}
                              <path
                                d="M8.1665 9H8.99984V12.3333H9.83317"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </span>
                        </button>
                      </li>
                      <li>
                        <button className="btn-filter btn-filter-item button__filter-child">
                          Hoạt động êm ái
                          <span
                            className="icon tooltip-filter"
                            style={{ display: "none" }}
                          >
                            <svg
                              width={18}
                              height={18}
                              viewBox="0 0 18 18"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <circle
                                cx={9}
                                cy={9}
                                r="7.5"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></circle>{" "}
                              <path
                                d="M8.9999 5.66667H9.00824"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>{" "}
                              <path
                                d="M8.1665 9H8.99984V12.3333H9.83317"
                                stroke="#71717A"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </span>
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              </section>{" "}
              <footer className="modal-card-foot">
                <div className="btn-filter-group show">
                  <button className="button is-small is-danger is-light">
                    Thiết lập lại
                  </button>{" "}
                  <button className="button is-small is-danger submit">
                    Xem kết quả
                  </button>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </div>

      <div className="sort-container">
        <div id="sortBlock" className="bannerTopHead">
          <div className="filter-sort__title">Sắp xếp theo</div>{" "}
          <div className="filter-sort__list">
            {sortCriteria.map((criterion) => (
              <button
                key={criterion.criteria}
                type="button"
                onClick={() => setSortBy(criterion.criteria)}
                className={`button__sort ${
                  sortBy === criterion.criteria ? "active" : ""
                }`}
              >
                {/* thêm class active vào button nếu được chọn */}
                <div className="icon">{criterion.icon}</div>
                {criterion.name}
              </button>
            ))}
          </div>{" "}
          <div className="filter-sort__mobile">
            <button className="active">Phổ biến</button>{" "}
            <div className="space-partition"></div>{" "}
            <button className="">Khuyến mãi</button>{" "}
            <div className="space-partition"></div>{" "}
            <button className="">
              Giá
              <svg
                width={16}
                height={16}
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.33325 5.49333L7.99992 2.82666L10.6666 5.49333"
                  stroke="#71717A"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>{" "}
                <path
                  d="M10.6666 10.8267L7.99992 13.4933L5.33325 10.8267"
                  stroke="#71717A"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </button>{" "}
            <div className="space-partition"></div>{" "}
            <button className="filter-button">
              Bộ lọc
              <span className="icon-filter">
                <svg
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill="#71717A"
                    d="M4 4H20V6.172C19.9999 6.70239 19.7891 7.21101 19.414 7.586L15 12V19L9 21V12.5L4.52 7.572C4.18545 7.20393 4.00005 6.7244 4 6.227V4Z"
                    stroke="#71717A"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </span>
            </button>
          </div>
        </div>{" "}
        <div className="clear"></div>
      </div>
      <div className="filter-sort__list-product">
        <div className="block-product-list-filter">
          <div className="product-list-filter is-flex is-flex-wrap-wrap">
            {products.map((product) => (
              <div
                className="product-info-container product-item"
                key={product.id}
              >
                <div className="product-info">
                  <Link
                    rel=""
                    href={`/product/${product.id}`}
                    className="product__link button__link"
                  >
                    <div className="product__image">
                      <Image
                        src={product.images[0]}
                        width={358}
                        height={358}
                        alt={product.name}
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
                      <span className="title-price" style={{ display: "none" }}>
                        :
                      </span>{" "}
                      <div className="box-info__box-price">
                        <p className="product__price--show">
                          {product.salePrice}
                        </p>{" "}
                        <p className="product__price--through">
                          {product.basePrice}
                        </p>{" "}
                        <div className="product__price--percent">
                          <p className="product__price--percent-detail">
                            Giảm&nbsp;<span>35%</span>
                          </p>
                        </div>
                      </div>
                    </div>{" "}
                    <div className="product__promotions">
                      <div>
                        <div className="promotion">
                          <div className="promo-list">
                            <ul>
                              <li className="pmh-title">PMH</li>
                              <li className="pmh-content">400,000&nbsp;₫</li>
                            </ul>
                          </div>
                          <p className="coupon-price">
                            Liên hệ hotline 1800.2097 để được nhận Voucher đến 5
                            triệu —&gt; Bao rẻ - đâu rẻ hơn CellphoneS giảm thêm
                            và <b>2 km</b> khác
                          </p>
                        </div>
                      </div>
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
                          aria-hidden="true"
                          focusable="false"
                          className="heart-border icon-svg icon-svg--color-cps"
                        >
                          <path d="M28.3 21.1a4.3 4.3 0 0 1 4.1 2.6 2.5 2.5 0 0 0 2.3 1.7c1 0 1.7-.6 2.2-1.7a3.7 3.7 0 0 1 3.7-2.6c2.7 0 5.2 2.7 5.3 5.8.2 4-5.4 11.2-9.3 15a2.8 2.8 0 0 1-2 1 3.4 3.4 0 0 1-2.2-1c-9.6-10-9.4-13.2-9.3-15 0-1 .6-5.8 5.2-5.8m0-3c-5.3 0-7.9 4.3-8.2 8.5-.2 3.2.4 7.2 10.2 17.4a6.3 6.3 0 0 0 4.3 1.9 5.7 5.7 0 0 0 4.1-1.9c1.1-1 10.6-10.7 10.3-17.3-.2-4.6-4-8.6-8.4-8.6a7.6 7.6 0 0 0-6 2.7 8.1 8.1 0 0 0-6.2-2.7z"></path>
                        </svg>{" "}
                        <svg
                          viewBox="0 0 19.2 18.5"
                          aria-hidden="true"
                          focusable="false"
                          className="heart-stroke icon-svg icon-svg--color-silver"
                        >
                          <path d="M9.66 18.48a4.23 4.23 0 0 1-2.89-1.22C.29 10.44-.12 7.79.02 5.67.21 2.87 1.95.03 5.42.01c1.61-.07 3.16.57 4.25 1.76A5.07 5.07 0 0 1 13.6 0c2.88 0 5.43 2.66 5.59 5.74.2 4.37-6.09 10.79-6.8 11.5-.71.77-1.7 1.21-2.74 1.23z"></path>
                        </svg>{" "}
                        <svg
                          viewBox="0 0 19.2 18.5"
                          aria-hidden="true"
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
            ))}
          </div>{" "}
          <div className="cps-block-content_btn-showmore">
            <a className="button btn-show-more button__show-more-product">
              Xem thêm 78 sản phẩm
              <svg
                width={24}
                height={24}
                viewBox="0 0 25 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.5 9L12.5 15L18.5 9"
                  stroke="#3B82F6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
