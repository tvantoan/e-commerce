"use client";
import { getProducts } from "@/apis/client/product";
import { Category } from "@/types/category";
import { ProductSummary, ProductParams } from "@/types/product";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const bannerImage: { [key: string]: string } = {
  "Thiết bị gia đình":
    "https://cdn2.cellphones.com.vn/insecure/rs:fill:1200:0/q:100/plain/https://media-asset.cellphones.com.vn/dashboard-v1/dien-gia-dinh-des.png",
  "Gia dụng nhà bếp":
    "https://cdn2.cellphones.com.vn/insecure/rs:fill:1200:0/q:100/plain/https://media-asset.cellphones.com.vn/dashboard-v1/gdnb_desk.jpg",
  "Sức khỏe và làm đẹp":
    "https://cdn2.cellphones.com.vn/insecure/rs:fill:1200:0/q:100/plain/https://media-asset.cellphones.com.vn/dashboard-v1/skld_desk.jpg",
};
const sortCriteria = [
  {
    name: "Đánh giá cao",
    sortBy: "avg_rating",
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
    name: "Theo giá",
    sortBy: "base_price",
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
    name: "Hàng mới về",
    sortBy: "created_at",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clip-path="url(#clip0_5423_467)">
          <path
            d="M4 19C4 19.5304 4.21071 20.0391 4.58579 20.4142C4.96086 20.7893 5.46957 21 6 21C6.53043 21 7.03914 20.7893 7.41421 20.4142C7.78929 20.0391 8 19.5304 8 19C8 18.4696 7.78929 17.9609 7.41421 17.5858C7.03914 17.2107 6.53043 17 6 17C5.46957 17 4.96086 17.2107 4.58579 17.5858C4.21071 17.9609 4 18.4696 4 19Z"
            stroke="#1D1D20"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></path>{" "}
          <path
            d="M9.5 17H6V3H4"
            stroke="#1D1D20"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></path>{" "}
          <path
            d="M6 5L20 6L19.385 10.302M12.5 13H6"
            stroke="#1D1D20"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></path>{" "}
          <path
            d="M17.8 20.817L15.628 21.955C15.5635 21.9886 15.491 22.0035 15.4186 21.9982C15.3461 21.993 15.2765 21.9677 15.2176 21.9251C15.1587 21.8826 15.1127 21.8245 15.0849 21.7574C15.0571 21.6903 15.0485 21.6167 15.06 21.545L15.475 19.134L13.718 17.427C13.6656 17.3763 13.6284 17.3119 13.6108 17.2411C13.5933 17.1703 13.5959 17.096 13.6186 17.0267C13.6412 16.9573 13.6829 16.8957 13.7388 16.8489C13.7948 16.8021 13.8627 16.772 13.935 16.762L16.363 16.41L17.449 14.217C17.4815 14.1517 17.5315 14.0967 17.5935 14.0583C17.6556 14.0199 17.7271 13.9995 17.8 13.9995C17.8729 13.9995 17.9444 14.0199 18.0065 14.0583C18.0685 14.0967 18.1185 14.1517 18.151 14.217L19.237 16.41L21.665 16.762C21.737 16.7724 21.8047 16.8027 21.8605 16.8495C21.9162 16.8964 21.9577 16.9579 21.9802 17.027C22.0028 17.0962 22.0056 17.1704 21.9882 17.241C21.9709 17.3117 21.9341 17.3761 21.882 17.427L20.125 19.134L20.539 21.544C20.5514 21.6159 20.5435 21.6898 20.516 21.7573C20.4885 21.8249 20.4426 21.8834 20.3836 21.9262C20.3245 21.969 20.2547 21.9944 20.1819 21.9995C20.1092 22.0046 20.0364 21.9892 19.972 21.955L17.8 20.817Z"
            stroke="#1D1D20"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></path>
        </g>{" "}
        <defs>
          <clipPath id="clip0_5423_467">
            <rect width="24" height="24" fill="white"></rect>
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    name: "Từ Thấp - Cao",
    sortOrder: "ASC",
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
    name: "Từ Cao - Thấp",
    sortOrder: "DESC",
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
  const subCategories = category.subCategories ?? [];
  const initialSubCategory = subCategories[0] ?? null;
  const [activeSubCategory, setActiveSubCategory] = useState<{
    id: number;
    name: string;
  } | null>(
    initialSubCategory
      ? { id: initialSubCategory.id, name: initialSubCategory.name }
      : null,
  );

  const [sortBy, setSortBy] = useState<
    "avg_rating" | "base_price" | "created_at"
  >("avg_rating");
  const [sortOrder, setSortOrder] = useState<"ASC" | "DESC">("DESC");

  const [products, setProducts] = useState<ProductSummary[]>([]);

  useEffect(() => {
    async function fetchProducts() {
      if (!activeSubCategory) return;

      // Gộp toàn bộ tham số lại tại đây để gửi đi
      const filterParams: ProductParams = {
        category_id: activeSubCategory.id,
        sortBy: sortBy,
        sortOrder: sortOrder,
        limit: 20,
      };

      const response = await getProducts(filterParams);
      setProducts(response.data || []);
    }

    fetchProducts();
  }, [activeSubCategory, sortBy, sortOrder]); // Chạy lại khi danh mục hoặc cách xếp thay đổi

  // 3. Hàm xử lý sự kiện click nút bấm thông minh
  const handleChangeSortCriteria = (criteria: (typeof sortCriteria)[0]) => {
    // Nếu nút đó cấu hình sortBy (Đánh giá cao / Hàng mới) thì cập nhật sortBy
    if (criteria.sortBy) {
      setSortBy(criteria.sortBy as any);
    }
    // Nếu nút đó cấu hình sortOrder (Thấp-Cao / Cao-Thấp) thì cập nhật sortOrder
    if (criteria.sortOrder) {
      setSortOrder(criteria.sortOrder as any);
    }
  };
  return (
    <div className="border-t border-neutral-200 pt-2 md:border-none">
      <Link className="mb-2 block md:mb-4" href={`/category/${category.slug}`}>
        <span className="cps-image-cdn relative inline-block h-auto w-full object-contain md:hidden">
          <Image
            alt={category.name}
            loading="lazy"
            width={1200}
            height={150}
            decoding="async"
            data-nimg="1"
            className="h-auto w-full object-contain opacity-100 transition-opacity duration-500 md:hidden"
            style={{ color: "transparent" }}
            src={bannerImage[category.name] || ""}
          />
        </span>
        <span className="cps-image-cdn relative hidden h-auto w-full object-contain md:block">
          <Image
            alt={category.name}
            loading="lazy"
            width={1200}
            height={120}
            decoding="async"
            data-nimg="1"
            className="hidden h-auto w-full object-contain opacity-100 transition-opacity duration-500 md:block"
            style={{ color: "transparent" }}
            src={bannerImage[category.name] || ""}
          />
        </span>
      </Link>
      <div className="hover:scrollbar-thumb-neutral-300 scrollbar-track-neutral-50/0 scrollbar scrollbar-thumb-transparent mx-auto mb-2 flex w-fit max-w-full items-start justify-start gap-2 overflow-x-auto md:mb-4 md:gap-4">
        {subCategories.map((subCategory) => (
          <div
            key={subCategory.id}
            className="group flex h-full w-auto min-w-21.25 cursor-pointer flex-col items-center justify-center gap-2 md:w-30"
            onClick={() =>
              setActiveSubCategory({
                id: subCategory.id,
                name: subCategory.name,
              })
            }
          >
            <div
              className={`to-primary-400 relative size-12.5 rounded-full from-white group-hover:bg-gradient-to-b sm:size-16 ${activeSubCategory?.id === subCategory.id && "bg-gradient-to-b"}`}
            >
              <span className="cps-image-cdn relative inline-block size-full object-contain sm:size-16">
                {subCategory.image_url && (
                  <Image
                    alt={subCategory.name}
                    loading="lazy"
                    width={128}
                    height={128}
                    decoding="async"
                    data-nimg="1"
                    className="size-full object-contain opacity-100 transition-opacity duration-500 sm:size-16"
                    src={subCategory.image_url}
                    style={{ color: "transparent" }}
                  />
                )}
              </span>
            </div>
            <span
              className={`sm:text-md text-center text-xs transition-colors duration-200 ease-in-out group-hover:text-red-600 ${activeSubCategory?.id === subCategory.id && "text-red-600"}`}
            >
              {subCategory.name}
            </span>
          </div>
        ))}
      </div>
      <div className="mb-3 flex items-center justify-between gap-4 overflow-x-auto pb-3">
        <div className="hidden text-xl font-bold whitespace-nowrap text-neutral-800 sm:inline-block">
          Sắp xếp theo
        </div>
        <div className="flex items-center gap-4">
          {sortCriteria.map((criteria) => (
            <button
              key={criteria.name}
              className={`flex h-10 cursor-pointer items-center justify-center gap-1 rounded-full border px-3 text-base font-medium whitespace-nowrap transition-all duration-200 ${
                sortBy === criteria.sortBy || sortOrder === criteria.sortOrder
                  ? "border-blue-500 bg-blue-50 text-blue-500"
                  : "border-neutral-200 bg-neutral-50 text-neutral-800 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-500"
              }`}
              onClick={() => handleChangeSortCriteria(criteria)}
            >
              <span className="size-5">{criteria.icon}</span>
              {criteria.name}
            </button>
          ))}
        </div>
      </div>

      <div className="py-2">
        <div className="swiper swiper-initialized swiper-horizontal swiper-grid slide-product-list">
          <div
            className="swiper-wrapper"
            style={{
              width: "2416px",
              cursor: "grab",
              transform: "translate3d(0px, 0px, 0px)",
            }}
          >
            {products.length > 0 &&
              products.map((item) => {
                return (
                  <div
                    key={item.id}
                    className="swiper-slide swiper-slide-active !h-auto"
                    style={{
                      height: "calc(50% - 4px)",
                      width: "233.6px",
                      marginRight: "8px",
                    }}
                  >
                    <div className="h-full p-1.5">
                      <div className="product-item animate-fade-in shadow-bottom-50 relative flex h-full min-h-51 flex-col rounded-2xl bg-white">
                        <Link
                          className="group flex-1 p-2.5 pb-0"
                          target="_self"
                          href={`/product/${item.id}`}
                        >
                          <span className="cps-image-cdn relative inline-block aspect-square h-auto w-full scale-90 object-contain transition-transform duration-300 group-hover:scale-95">
                            <Image
                              alt={item.name}
                              loading="lazy"
                              width={300}
                              height={300}
                              decoding="async"
                              data-nimg="1"
                              className="aspect-square h-auto w-full scale-90 object-contain opacity-100 transition-opacity transition-transform duration-300 duration-500 group-hover:scale-95"
                              src={item.images[0]}
                              style={{ color: "transparent" }}
                            />
                          </span>
                          <h3
                            title={item.name}
                            className="mb-1 line-clamp-2 h-9 text-xs leading-normal font-bold text-neutral-900 sm:h-10.5 sm:text-base"
                          >
                            {item.name}
                          </h3>
                          <div className="bg-negative-100 text-negative-900 mb-1 w-fit rounded-sm px-1 py-0.5 text-[10px] empty:hidden md:px-2 md:py-1 md:text-xs"></div>
                          <div className="mb-1 flex flex-wrap items-center gap-1.5">
                            <p className="sm:text-medium text-primary-600 text-xs font-bold">
                              {item.salePrice}
                            </p>
                            <p className="text-[10px] text-gray-300 line-through sm:text-xs">
                              {item.basePrice}
                            </p>
                          </div>
                          <div className="absolute -top-1.5 left-2.5 flex h-5.5 w-19.5 items-center justify-center text-[10px] font-medium text-white">
                            Giảm{" "}
                            <span className="ml-0.5 text-xs font-medium">
                              35%
                            </span>
                          </div>
                          <div className="absolute top-0 -right-1.25 flex h-7.25 w-18.75 items-center justify-center overflow-hidden text-[10px] font-medium text-blue-500">
                            <span className="mb-2 line-clamp-1 text-[10px] font-normal md:mb-1.5">
                              Trả góp{" "}
                              <span className="text-xs font-medium">0%</span>
                            </span>
                          </div>
                          <div className="mb-1 flex items-center gap-1 rounded-sm bg-neutral-100 p-1 text-[10px] text-neutral-900 sm:text-xs">
                            <div className="line-clamp-2 has-[.promotion]:line-clamp-none">
                              <div className="promotion">
                                <div className="promo-list">
                                  <ul>
                                    <li className="pmh-title">PMH</li>
                                    <li className="pmh-content">
                                      400,000&nbsp;₫
                                    </li>
                                  </ul>
                                </div>
                                <p className="coupon-price">
                                  Liên hệ hotline 1800.2097 để được nhận Voucher
                                  đến 5 triệu —&gt; Bao rẻ - đâu rẻ hơn
                                  CellphoneS giảm thêm và <b>2 km</b> khác
                                </p>
                              </div>
                            </div>
                          </div>
                        </Link>
                        <div className="mt-auto flex items-center justify-between px-2.5 pt-1.5 pb-2.5 empty:hidden">
                          {item.avg_rating > 0 && (
                            <div className="md:text-md flex items-center gap-0.5 text-base font-semibold">
                              <svg
                                stroke="currentColor"
                                fill="currentColor"
                                stroke-width="0"
                                viewBox="0 0 576 512"
                                className="size-4.5 fill-yellow-400"
                                height="1em"
                                width="1em"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path d="M259.3 17.8L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0z"></path>
                              </svg>
                              <span>{item.avg_rating.toFixed(1)}</span>
                            </div>
                          )}
                          <button
                            data-slot="button"
                            className="cpsui:flex cpsui:items-center cpsui:justify-center cpsui:gap-2x-small cpsui:cursor-pointer cpsui:disabled:cursor-not-allowed cpsui:border cpsui:border-[1px] cpsui:text-small cpsui:px-1x-small cpsui:py-2x-small cpsui:min-h-[24px] cpsui:rounded-small cpsui:border-pure-white cpsui:text-info-500 cpsui:bg-pure-white cpsui:hover:border-neutral-50 cpsui:hover:bg-neutral-50 cpsui:disabled:border-pure-white cpsui:disabled:text-black-300 cpsui:disabled:bg-pure-white group ml-auto flex h-8 items-center gap-1"
                          >
                            <svg
                              stroke="currentColor"
                              fill="none"
                              strokeWidth={2}
                              viewBox="0 0 24 24"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="group-hover:animate-heartbeat size-5.5"
                              height="1em"
                              width="1em"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                            <span className="hidden sm:inline-block">
                              Yêu thích
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
          <button className="swiper-button-prev shadow-bottom-400 absolute top-1/2 left-0 z-10 flex h-14 w-7 -translate-y-1/2 !cursor-default cursor-pointer items-center justify-center rounded-r-full border-neutral-100 bg-white/80 p-0 opacity-0 transition-all duration-150 after:hidden hover:bg-white/100 md:h-18 md:w-9">
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth={0}
              viewBox="0 0 512 512"
              className="mr-1 size-6 text-neutral-800 md:mr-1.5 md:size-7.5"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={48}
                d="M328 112 184 256l144 144"
              ></path>
            </svg>
          </button>
          <button className="swiper-button-next shadow-bottom-400 absolute top-1/2 right-0 z-10 flex h-14 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-l-full border-neutral-100 bg-white/80 p-0 transition-all duration-150 after:hidden hover:bg-white/100 md:h-18 md:w-9">
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth={0}
              viewBox="0 0 512 512"
              className="ml-1 size-6 text-neutral-800 md:ml-1.5 md:size-7.5"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={48}
                d="m184 112 144 144-144 144"
              ></path>
            </svg>
          </button>
          <div className="swiper-pagination mx-auto mt-4 flex justify-center gap-1 empty:hidden in-only:hidden"></div>
        </div>
        <Link
          data-slot="button"
          className="cpsui:flex cpsui:items-center cpsui:justify-center cpsui:gap-2x-small cpsui:cursor-pointer cpsui:disabled:cursor-not-allowed cpsui:border cpsui:border-[1px] cpsui:text-medium cpsui:px-medium cpsui:py-1x-small cpsui:min-h-[48px] cpsui:rounded-base cpsui:border-info-50 cpsui:text-info-500 cpsui:bg-info-50 cpsui:hover:border-info-200 cpsui:hover:bg-info-200 cpsui:disabled:text-black-300 cpsui:disabled:bg-neutral-200 cpsui:disabled:border-neutral-200 animate-fade-in mx-auto mt-3 mb-3 w-fit text-red-800 transition-all duration-300 sm:mt-6 sm:mb-0"
          href={activeSubCategory ? `/category/${activeSubCategory.id}` : "#"}
        >
          Xem tất cả {activeSubCategory?.name}
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth={0}
            viewBox="0 0 512 512"
            className="size-5 md:size-6"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={48}
              d="m184 112 144 144-144 144"
            ></path>
          </svg>
        </Link>
      </div>
    </div>
  );
}
