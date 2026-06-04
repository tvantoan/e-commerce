"use client";
import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/stores/store";
import { getCategories } from "@/apis/server/category";
import { Category } from "@/types/category";

export default function CategoriesDialog({
  categories,
}: {
  categories: Category[];
}) {
  const activeDialog = useStore((state) => state.activeDialog);
  const closeDialog = useStore((state) => state.closeDialog);
  if (activeDialog !== "categories") {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[3px]"
      onClick={() => closeDialog()}
    >
      <div
        className="mx-auto max-w-screen-xl -translate-x-1 transition-all duration-200"
        style={{ marginTop: "106px" }}
      >
        <div className="animate-fade-in-fast w-fit">
          <div className="relative w-fit">
            {/* <div className="shadow-bottom-50 flex w-56 flex-col overflow-x-hidden rounded-xl bg-white py-2 text-neutral-800">
              <div className="flex h-10 cursor-pointer items-center px-3 hover:bg-neutral-100">
                <Image
                  alt="Điện thoại, Tablet"
                  loading="lazy"
                  width={28}
                  height={28}
                  decoding="async"
                  data-nimg="1"
                  className="mr-2"
                  src="https://dashboard.cellphones.com.vn/storage/icon-homepage-mobile.svg"
                  style={{ color: "transparent" }}
                />
                <span className="mr-1 text-xs font-semibold">
                  <Link className="hover:text-primary-500" href="/mobile.html">
                    Điện thoại
                  </Link>
                  ,
                </span>
                <span className="mr-1 text-xs font-semibold">
                  <Link className="hover:text-primary-500" href="/tablet.html">
                    Tablet
                  </Link>
                </span>
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  className="ml-auto size-5 text-neutral-400"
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
              </div>
              <Link
                className="group flex h-10 cursor-pointer items-center px-3 hover:bg-neutral-100"
                href="/laptop.html"
              >
                <Image
                  alt="Laptop"
                  loading="lazy"
                  width={28}
                  height={28}
                  decoding="async"
                  data-nimg="1"
                  className="text-primary-500 fill-primary-500 mr-2"
                  src="https://dashboard.cellphones.com.vn/storage/icon-homepage-laptop.svg"
                  style={{ color: "transparent" }}
                />
                <p className="group-hover:text-primary-500 text-xs font-semibold">
                  Laptop
                </p>
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  className="ml-auto size-5 text-neutral-400"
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
              <div className="flex h-10 cursor-pointer items-center px-3 hover:bg-neutral-100">
                <Image
                  alt="Âm thanh, Mic thu âm"
                  loading="lazy"
                  width={28}
                  height={28}
                  decoding="async"
                  data-nimg="1"
                  className="mr-2"
                  src="https://dashboard.cellphones.com.vn/storage/icon-homepage-audio-2.svg"
                  style={{ color: "transparent" }}
                />
                <span className="mr-1 text-xs font-semibold">
                  <Link
                    className="hover:text-primary-500"
                    href="/thiet-bi-am-thanh.html"
                  >
                    Âm thanh
                  </Link>
                  ,
                </span>
                <span className="mr-1 text-xs font-semibold">
                  <Link
                    className="hover:text-primary-500"
                    href="/thiet-bi-am-thanh/micro-thu-am.html"
                  >
                    Mic thu âm
                  </Link>
                </span>
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  className="ml-auto size-5 text-neutral-400"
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
              </div>
              <div className="flex h-10 cursor-pointer items-center px-3 hover:bg-neutral-100">
                <Image
                  alt="Đồng hồ, Camera"
                  loading="lazy"
                  width={28}
                  height={28}
                  decoding="async"
                  data-nimg="1"
                  className="mr-2"
                  src="https://dashboard.cellphones.com.vn/storage/icon-homepage-watch.svg"
                  style={{ color: "transparent" }}
                />
                <span className="mr-1 text-xs font-semibold">
                  <Link
                    className="hover:text-primary-500"
                    href="/do-choi-cong-nghe.html"
                  >
                    Đồng hồ
                  </Link>
                  ,
                </span>
                <span className="mr-1 text-xs font-semibold">
                  <Link
                    className="hover:text-primary-500"
                    href="/phu-kien/camera.html"
                  >
                    Camera
                  </Link>
                </span>
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  className="ml-auto size-5 text-neutral-400"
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
              </div>
              <div className="flex h-10 cursor-pointer items-center px-3 hover:bg-neutral-100">
                <Image
                  alt="Đồ gia dụng"
                  loading="lazy"
                  width={28}
                  height={28}
                  decoding="async"
                  data-nimg="1"
                  className="mr-2"
                  src="https://dashboard.cellphones.com.vn/storage/icon-homepage-home-appliances.svg"
                  style={{ color: "transparent" }}
                />
                <span className="mr-1 text-xs font-semibold">
                  <Link
                    className="hover:text-primary-500"
                    href="/do-gia-dung.html
"
                  >
                    Đồ gia dụng
                  </Link>
                  ,
                </span>
                <span className="mr-1 text-xs font-semibold">
                  <Link
                    className="hover:text-primary-500"
                    href="/nha-thong-minh/suc-khoe-lam-dep.html"
                  >
                    Làm đẹp
                  </Link>
                </span>
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  className="ml-auto size-5 text-neutral-400"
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
              </div>
              <Link
                className="group flex h-10 cursor-pointer items-center px-3 hover:bg-neutral-100"
                href="/phu-kien.html"
              >
                <Image
                  alt="Phụ kiện"
                  loading="lazy"
                  width={28}
                  height={28}
                  decoding="async"
                  data-nimg="1"
                  className="text-primary-500 fill-primary-500 mr-2"
                  src="https://dashboard.cellphones.com.vn/storage/icon-homepage-accessories.svg"
                  style={{ color: "transparent" }}
                />
                <p className="group-hover:text-primary-500 text-xs font-semibold">
                  Phụ kiện
                </p>
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  className="ml-auto size-5 text-neutral-400"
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
              <div className="flex h-10 cursor-pointer items-center px-3 hover:bg-neutral-100">
                <Image
                  alt="PC, Màn hình, Máy in"
                  loading="lazy"
                  width={28}
                  height={28}
                  decoding="async"
                  data-nimg="1"
                  className="mr-2"
                  src="https://dashboard.cellphones.com.vn/storage/icon-homepage-pc.svg"
                  style={{ color: "transparent" }}
                />
                <span className="mr-1 text-xs font-semibold">
                  <Link
                    className="hover:text-primary-500"
                    href="/may-tinh-de-ban.html"
                  >
                    PC
                  </Link>
                  ,
                </span>
                <span className="mr-1 text-xs font-semibold">
                  <Link
                    className="hover:text-primary-500"
                    href="/man-hinh.html"
                  >
                    Màn hình
                  </Link>
                  ,
                </span>
                <span className="mr-1 text-xs font-semibold">
                  <Link className="hover:text-primary-500" href="/may-in.html">
                    Máy in
                  </Link>
                </span>
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  className="ml-auto size-5 text-neutral-400"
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
              </div>
              <div className="flex h-10 cursor-pointer items-center px-3 hover:bg-neutral-100">
                <Image
                  alt="Tivi, Điện máy"
                  loading="lazy"
                  width={28}
                  height={28}
                  decoding="async"
                  data-nimg="1"
                  className="mr-2"
                  src="https://dashboard.cellphones.com.vn/storage/icon-homepage-tv.svg"
                  style={{ color: "transparent" }}
                />
                <span className="mr-1 text-xs font-semibold">
                  <Link className="hover:text-primary-500" href="/tivi.html">
                    Tivi
                  </Link>
                  ,
                </span>
                <span className="mr-1 text-xs font-semibold">
                  <Link
                    className="hover:text-primary-500"
                    href="/dien-may.html"
                  >
                    Điện máy
                  </Link>
                </span>
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  className="ml-auto size-5 text-neutral-400"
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
              </div>
              <Link
                className="group flex h-10 cursor-pointer items-center px-3 hover:bg-neutral-100"
                href="/thu-cu-doi-moi"
              >
                <Image
                  alt="Thu cũ đổi mới"
                  loading="lazy"
                  width={28}
                  height={28}
                  decoding="async"
                  data-nimg="1"
                  className="text-primary-500 fill-primary-500 mr-2"
                  src="https://dashboard.cellphones.com.vn/storage/icon-homepage-trade-in.svg"
                  style={{ color: "transparent" }}
                />
                <p className="group-hover:text-primary-500 text-xs font-semibold">
                  Thu cũ đổi mới
                </p>
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  className="ml-auto size-5 text-neutral-400"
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
              <Link
                className="group flex h-10 cursor-pointer items-center px-3 hover:bg-neutral-100"
                href="/hang-cu.html"
              >
                <Image
                  alt="Hàng cũ"
                  loading="lazy"
                  width={28}
                  height={28}
                  decoding="async"
                  data-nimg="1"
                  className="text-primary-500 fill-primary-500 mr-2"
                  src="https://dashboard.cellphones.com.vn/storage/icon-homepage-used-goods.svg"
                  style={{ color: "transparent" }}
                />
                <p className="group-hover:text-primary-500 text-xs font-semibold">
                  Hàng cũ
                </p>
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  className="ml-auto size-5 text-neutral-400"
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
              <Link
                className="group flex h-10 cursor-pointer items-center px-3 hover:bg-neutral-100"
                href="/danh-sach-khuyen-mai"
              >
                <Image
                  alt="Khuyến mãi"
                  loading="lazy"
                  width={28}
                  height={28}
                  decoding="async"
                  data-nimg="1"
                  className="text-primary-500 fill-primary-500 mr-2"
                  src="https://dashboard.cellphones.com.vn/storage/icon-homepage-promotions.svg"
                  style={{ color: "transparent" }}
                />
                <p className="group-hover:text-primary-500 text-xs font-semibold">
                  Khuyến mãi
                </p>
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  className="ml-auto size-5 text-neutral-400"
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
              <Link
                className="group flex h-10 cursor-pointer items-center px-3 hover:bg-neutral-100"
                href="/sforum"
              >
                <Image
                  alt="Tin công nghệ"
                  loading="lazy"
                  width={28}
                  height={28}
                  decoding="async"
                  data-nimg="1"
                  className="text-primary-500 fill-primary-500 mr-2"
                  src="https://dashboard.cellphones.com.vn/storage/icon-homepage-tech-news.svg"
                  style={{ color: "transparent" }}
                />
                <p className="group-hover:text-primary-500 text-xs font-semibold">
                  Tin công nghệ
                </p>
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  className="ml-auto size-5 text-neutral-400"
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
            </div> */}
            <div
              className="absolute top-0 left-56 w-[calc(100vw_-_224px)] max-w-[calc(1200px_-_224px)] pl-2"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="scrollbar-thin scrollbar-thumb-neutral-400 scrollbar-track-neutral-50/0 h-[496px] rounded-xl bg-white px-3 py-4 shadow-lg md:overflow-y-auto">
                <div className="columns-3 gap-x-2 gap-y-4">
                  {categories?.map((category: Category) => (
                    <div
                      className="mb-4 break-inside-avoid px-1 text-sm"
                      key={category.id}
                    >
                      <div className="mb-1.25 font-medium">{category.name}</div>
                      <div className="flex h-fit flex-row flex-wrap gap-2">
                        {category.subCategories.map((subCategory) => (
                          <Link
                            key={subCategory.id}
                            className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                            href={`/${category.slug}/${subCategory.slug}`}
                          >
                            <span className="cps-image-cdn relative inline-block w-9">
                              {subCategory.image_url && (
                                <Image
                                  alt={subCategory.name}
                                  loading="lazy"
                                  width={0}
                                  height={50}
                                  decoding="async"
                                  data-nimg="1"
                                  className="w-9 object-contain opacity-100 transition-opacity duration-500"
                                  src={subCategory.image_url}
                                  style={{ color: "transparent" }}
                                />
                              )}
                            </span>
                            <span className="w-fit text-center">
                              {subCategory.name}
                            </span>
                            {/* <div className="bg-primary-500 absolute top-0 right-0 rounded-tr-md rounded-bl-lg px-1.5 text-[8px] font-semibold text-white">
                              Hot
                            </div> */}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}

                  <div className="mb-4 break-inside-avoid px-1 text-sm">
                    <div className="mb-1.25 font-medium">
                      Sản phẩm nổi bật⚡
                    </div>
                    <div className="flex h-fit flex-row flex-wrap gap-2">
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/robot-hut-bui-ecovacs-t80s-omni.html"
                      >
                        <span className="text-center">
                          Robot hút bụi Ecovacs T80S Omni
                        </span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/robot-hut-bui-ecovacs-deebot-t90-pro-omni.html"
                      >
                        <span className="text-center">
                          Robot hút bụi Ecovacs Deebot T90 Pro Omni
                        </span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/nha-thong-minh/may-hut-bui/may-hut-bui-cam-tay/tineco.html"
                      >
                        <span className="text-center">
                          Máy lau sàn hút bụi Tineco
                        </span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/may-loc-khong-khi-dyson-purifier-big-quiet-formaldehyde-bp03.html"
                      >
                        <span className="text-center">
                          Máy lọc không khí Dyson
                        </span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/nha-thong-minh/may-hut-bui/may-hut-bui-cam-tay/dyson.html"
                      >
                        <span className="text-center">
                          Hút bụi cầm tay Dyson
                        </span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/may-loc-khong-khi-xiaomi-air-purifier-max.html"
                      >
                        <span className="text-center">
                          Máy lọc không khí Xiaomi Air Purifier Max
                        </span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/robot-hut-bui-roborock-q-revo-5ae.html"
                      >
                        <span className="text-center">
                          Robot hút bụi Roborock Q Revo 5AE
                        </span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/robot-hut-bui-dreame-x50-ultra.html"
                      >
                        <span className="text-center">
                          Robot hút bụi Dreame X50 Ultra
                        </span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/may-chieu-mini-wanbo-x5-pro.html"
                      >
                        <span className="text-center">
                          Máy chiếu hiệu Wanbo X5 Pro
                        </span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/quat-thong-minh-mi-smart-standing-fan-2-lite.html"
                      >
                        <span className="text-center">
                          Quạt thông minh Xiaomi
                        </span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/may-choi-game-sony-playstation-5-slim.html"
                      >
                        <span className="text-center">
                          Máy chơi game Sony PS5 Slim
                        </span>
                      </Link>
                    </div>
                  </div>
                  <div className="mb-4 break-inside-avoid px-1 text-sm">
                    <div className="mb-1.25 font-medium">
                      Thương hiệu gia dụng
                    </div>
                    <div className="flex h-fit flex-row flex-wrap gap-2">
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/do-gia-dung/philips.html"
                      >
                        <span className="text-center">Philips</span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/do-gia-dung/panasonic.html"
                      >
                        <span className="text-center">Panasonic</span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/do-gia-dung/sunhouse.html"
                      >
                        <span className="text-center">Sunhouse</span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/do-gia-dung/sharp.html"
                      >
                        <span className="text-center">Sharp</span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/do-gia-dung/gaabor.html"
                      >
                        <span className="text-center">Gaabor</span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/do-gia-dung/bear.html"
                      >
                        <span className="text-center">Bear</span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/do-gia-dung/aqua.html"
                      >
                        <span className="text-center">AQUA</span>
                        <div className="bg-primary-500 absolute top-0 right-0 rounded-tr-md rounded-bl-lg px-1.5 text-[8px] font-semibold text-white"></div>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/do-gia-dung/toshiba.html"
                      >
                        <span className="text-center">Toshiba</span>
                        <div className="bg-primary-500 absolute top-0 right-0 rounded-tr-md rounded-bl-lg px-1.5 text-[8px] font-semibold text-white"></div>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/do-gia-dung/midea.html"
                      >
                        <span className="text-center">Midea</span>
                        <div className="bg-primary-500 absolute top-0 right-0 rounded-tr-md rounded-bl-lg px-1.5 text-[8px] font-semibold text-white"></div>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/do-gia-dung/dreame.html"
                      >
                        <span className="text-center">Dreame</span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/do-gia-dung/xiaomi.html"
                      >
                        <span className="text-center">Xiaomi</span>
                      </Link>
                      <Link
                        className="relative flex min-h-10 items-center justify-center gap-1 rounded-md border border-neutral-200 px-2 text-xs empty:hidden hover:border-neutral-300 hover:bg-neutral-50"
                        href="/do-gia-dung/cuckoo.html"
                      >
                        <span className="text-center">Cuckoo</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
