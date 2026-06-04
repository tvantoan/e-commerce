"use server";
import "./home.css";
import Header from "@/app/_components/Header";
import ImageSlider from "@/app/_components/ImageSlider";
import Brand from "@/app/_components/Brand";
import Description from "@/app/_components/Description";
import Forum from "@/app/_components/Forum";
import Comments from "@/app/_components/Comments";
import Footer from "@/app/_components/Footer";
import CategoryTab from "@/app/_components/CategoryTab";

import { getCategories } from "@/apis/server/category";
import { Category } from "@/types/category";

import NotificationDialog from "@/app/_components/NotificationDialog";
import CategoriesDialog from "@/app/_components/CategoriesDialog";
import LocationDialog from "@/app/_components/LocationDialog";
import ProductSection from "@/app/_components/ProductSection";
import ScrollToTop from "@/app/_components/ScrollToTop";

export default async function Home() {
  const categories = (await getCategories().catch(() => [])) as Category[];
  console.log(categories);

  return (
    <>
      <div id="layout-provider" style={{ paddingTop: "30px" }}>
        <Header />

        {categories.length > 0 && <CategoriesDialog categories={categories} />}
        <main className="mx-auto max-w-screen-xl">
          {/* <BreadCrumb /> */}
          <div className="animate-fade-in px-2.5 sm:px-0">
            <div className="mb-3 w-full">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <ImageSlider />
              </div>
            </div>
            <h1 className="mt-3 mb-0 text-base font-bold text-neutral-800 sm:mb-1 sm:text-xl">
              Đồ gia dụng
            </h1>
            <Brand />
            <CategoryTab categories={categories} />
            <div className="my-3 w-full"></div>
            <div className="my-3 w-full">
              <div className="mb-0 md:mb-10">
                <h2 className="sub-cate-title h-0 overflow-hidden">
                  Thiết bị gia đình
                </h2>
                {categories.length > 0 &&
                  categories.map((category, index) => (
                    <ProductSection key={index} category={category} />
                  ))}
              </div>
            </div>
            <div className="relative my-3 flex flex-col-reverse gap-6 md:flex-row">
              <Description />
              <Forum />
            </div>
            <Comments />
          </div>
        </main>
        <Footer />
        <ScrollToTop />
        <button
          data-slot="popover-trigger"
          className="cpsui:flex cpsui:items-center cpsui:justify-center cpsui:gap-2x-small cpsui:cursor-pointer cpsui:disabled:cursor-not-allowed cpsui:border cpsui:border-[1px] cpsui:text-base cpsui:px-medium cpsui:py-1x-small cpsui:min-h-[40px] cpsui:rounded-base cpsui:border-primary-500 cpsui:bg-primary-500 cpsui:text-pure-white cpsui:hover:border-primary-700 cpsui:hover:bg-primary-700 cpsui:disabled:text-black-300 cpsui:disabled:bg-neutral-200 cpsui:disabled:border-neutral-200 fixed right-2.5 bottom-3 z-10 flex-col-reverse gap-1 rounded-lg p-0.5 text-xs font-normal transition-all duration-300 sm:bottom-11 sm:w-29 sm:flex-row sm:rounded-xl sm:px-4 sm:py-2 sm:text-base sm:font-semibold xl:right-[calc(50%_-_600px)] xl:bottom-8"
          type="button"
          aria-haspopup="dialog"
          aria-expanded="false"
          aria-controls="radix-«R19d6jb»"
          data-state="closed"
        >
          Liên hệ
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth={0}
            viewBox="0 0 24 24"
            className="size-4.5 sm:size-6"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path fill="none" d="M0 0h24v24H0V0z"></path>
            <path d="M19 14v4h-2v-4h2M7 14v4H6c-.55 0-1-.45-1-1v-3h2m5-13a9 9 0 0 0-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h4v1h-7v2h6c1.66 0 3-1.34 3-3V10a9 9 0 0 0-9-9z"></path>
          </svg>
        </button>
      </div>
      <LocationDialog />
      <NotificationDialog />
    </>
  );
}
