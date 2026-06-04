import Image from "next/image";
import Link from "next/link";
export default function ImageSlider() {
  return (
    <div
      data-fetch-key="TopSlidingBanner:0"
      className="block-top-sliding-banner is-flex"
    >
      <div className="block-sliding">
        {/* reverse-banner style */}
        <div className="swiper-container banner-slide swiper-container-initialized swiper-container-horizontal">
          <div
            className="swiper-wrapper"
            style={{
              transitionDuration: "0ms",
              transform: "translate3d(-5445px, 0px, 0px)",
            }}
          >
            <div
              className="swiper-slide swiper-slide-duplicate swiper-slide-duplicate-active"
              data-swiper-slide-index="0"
              style={{ width: "595px", marginRight: "10px" }}
            >
              <Link
                href="https://cellphones.com.vn/robot-hut-bui-roborock-q-revo-s.html"
                className="banner-img button__link-banner"
              >
                <Image
                  src="https://cdn2.cellphones.com.vn/insecure/rs:fill:595:100/q:100/plain/https://media-asset.cellphones.com.vn/dashboard-v1/robot-hut-bui-roborock-q-revo-s.jpg"
                  width={595}
                  height={100}
                  alt="Robot hút bụi lau nhà Roborock Q Revo S"
                  loading="lazy"
                />
              </Link>
            </div>
          </div>
          <div className="swiper-pagination swiper-pagination-clickable swiper-pagination-bullets">
            <span
              className="swiper-pagination-bullet swiper-pagination-bullet-active"
              tabIndex={0}
              role="button"
              aria-label="Go to slide 1"
            ></span>
          </div>
          <div
            className="swiper-button-prev button__view-banner-prev"
            tabIndex={0}
            role="button"
            aria-label="Previous slide"
          >
            <div className="icon">
              <svg
                height={15}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
              >
                <path d="M224 480c-8.188 0-16.38-3.125-22.62-9.375l-192-192c-12.5-12.5-12.5-32.75 0-45.25l192-192c12.5-12.5 32.75-12.5 45.25 0s12.5 32.75 0 45.25L77.25 256l169.4 169.4c12.5 12.5 12.5 32.75 0 45.25C240.4 476.9 232.2 480 224 480z"></path>
              </svg>
            </div>
          </div>
          <div
            className="swiper-button-next button__view-banner-next"
            tabIndex={0}
            role="button"
            aria-label="Next slide"
          >
            <div className="icon">
              <svg
                height={15}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
              >
                <path d="M96 480c-8.188 0-16.38-3.125-22.62-9.375c-12.5-12.5-12.5-32.75 0-45.25L242.8 256L73.38 86.63c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l192 192c12.5 12.5 12.5 32.75 0 45.25l-192 192C112.4 476.9 104.2 480 96 480z"></path>
              </svg>
            </div>
          </div>
          <span
            className="swiper-notification"
            aria-live="assertive"
            aria-atomic="true"
          ></span>
        </div>
      </div>{" "}
    </div>
  );
}
