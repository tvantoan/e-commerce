"use client";
import { useState, useEffect } from "react";
export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Theo dõi vị trí cuộn chuột của người dùng
  useEffect(() => {
    const toggleVisibility = () => {
      // Hiện nút nếu cuộn xuống quá 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    isVisible && (
      <button
        data-slot="button"
        onClick={scrollToTop}
        className="cpsui:flex cpsui:items-center cpsui:justify-center cpsui:gap-2x-small cpsui:cursor-pointer cpsui:disabled:cursor-not-allowed cpsui:border cpsui:border-[1px] cpsui:text-base cpsui:px-medium cpsui:py-1x-small cpsui:min-h-[40px] cpsui:rounded-base cpsui:border-primary-500 cpsui:bg-primary-500 cpsui:text-pure-white cpsui:hover:border-primary-700 cpsui:hover:bg-primary-700 cpsui:disabled:text-black-300 cpsui:disabled:bg-neutral-200 cpsui:disabled:border-neutral-200 fixed right-2.5 bottom-23 z-10 flex-col-reverse gap-1 rounded-lg border-black bg-black p-0.5 text-xs font-normal whitespace-nowrap opacity-100 transition-all duration-300 hover:border-black/85 hover:bg-black/85 sm:w-29 sm:flex-row sm:rounded-xl sm:px-4 sm:py-2 sm:text-base sm:font-semibold xl:right-[calc(50%_-_600px)] xl:bottom-20"
      >
        Lên đầu
        <svg
          stroke="currentColor"
          fill="none"
          strokeWidth={2}
          viewBox="0 0 24 24"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4.5 sm:size-6"
          height="1em"
          width="1em"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polyline points="17 11 12 6 7 11"></polyline>
          <polyline points="17 18 12 13 7 18"></polyline>
        </svg>
      </button>
    )
  );
}
