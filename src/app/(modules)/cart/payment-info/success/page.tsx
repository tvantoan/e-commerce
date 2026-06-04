import Link from "next/link";
import Image from "next/image";
import "./success.css";
export default function Success({ orderId }: { orderId: number }) {
  return (
    <div id="__nuxt">
      <div id="__layout">
        <div
          data-fetch-key="data-v-1546f1ba:0"
          className="bg-main"
          data-v-1546f1ba=""
        >
          <div data-v-1546f1ba="">
            <header
              id="cpsHeader"
              className="cps-header d-flex align-items-center"
            >
              <nav className="d-flex align-items-center justify-content-between">
                <div className="box-logo">
                  <Link href="https://cellphones.com.vn/">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      xmlnsXlink="http://www.w3.org/1999/xlink"
                      width="269.231"
                      height={50}
                      viewBox="0 0 269.231 50"
                      className="logo-desk"
                    >
                      <defs>
                        <pattern
                          id="patternLogo"
                          preserveAspectRatio="xMidYMid slice"
                          width="100%"
                          height="100%"
                          viewBox="0 0 530 95"
                        >
                          {/* <image width={530} height={95}></image> */}
                        </pattern>
                      </defs>{" "}
                      <rect
                        id="header__logo--bg"
                        width="269.231"
                        height={50}
                        fill="url(#patternLogo)"
                      ></rect>
                    </svg>{" "}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      xmlnsXlink="http://www.w3.org/1999/xlink"
                      viewBox="0 0 120 120"
                      className="logo-mobile"
                    >
                      <title>Logo CellphoneS</title>{" "}
                      <g id="Layer_2" data-name="Layer 2">
                        <g id="Layer_1-2" data-name="Layer 1">
                          {/* <image width={120} height={120}></image> */}
                        </g>
                      </g>
                    </svg>
                  </Link>
                </div>{" "}
                <div id="changeProvince" className="mb-1">
                  <div className="box-local-store">
                    <button
                      type="button"
                      className="btn btn-secondary disabled"
                    >
                      <div className="box-icon">
                        <svg
                          id="Layer_1"
                          data-name="Layer 1"
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                          viewBox="0 0 100 100"
                        >
                          {/* <image width={100} height={100}></image> */}
                        </svg>{" "}
                        <p className="title">Xem giá tại</p>
                      </div>{" "}
                      <div className="box-content">
                        <p className="text-center">
                          <span style={{ width: "100%" }}>Hà Nội</span>
                        </p>
                      </div>
                    </button>
                  </div>
                </div>{" "}
                <div className="box-search">
                  <form>
                    <div className="cps-group-input d-flex">
                      <div className="input-group-btn">
                        <button
                          type="submit"
                          className="text-dark border-0 pr-0 shadow-none outline-none"
                        >
                          <svg
                            aria-hidden="true"
                            focusable="false"
                            data-prefix="fas"
                            data-icon="search"
                            role="img"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 512 512"
                            className="svg-inline--fa fa-search fa-w-16"
                          >
                            <path
                              fill="currentColor"
                              d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z"
                              className=""
                            ></path>
                          </svg>
                        </button>
                      </div>{" "}
                      <input
                        id="inp$earch"
                        type="text"
                        placeholder="Bạn cần tìm gì?"
                        autoComplete="off"
                        defaultValue=""
                        className="cps-input"
                      />{" "}
                      <div
                        id="search_autocomplete"
                        className="box-search-result search-autocomplete is-hidden"
                        style={{ overflow: "hidden" }}
                      >
                        <div
                          style={{ overflowY: "auto", maxHeight: "inherit" }}
                        >
                          <div className="category-box is-hidden mb-1">
                            <div className="title-box">
                              <svg
                                width={16}
                                height={16}
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M2 6.66667C2 7.2795 2.12071 7.88634 2.35523 8.45252C2.58975 9.01871 2.93349 9.53316 3.36683 9.9665C3.80017 10.3998 4.31462 10.7436 4.88081 10.9781C5.447 11.2126 6.05383 11.3333 6.66667 11.3333C7.2795 11.3333 7.88634 11.2126 8.45252 10.9781C9.01871 10.7436 9.53316 10.3998 9.9665 9.9665C10.3998 9.53316 10.7436 9.01871 10.9781 8.45252C11.2126 7.88634 11.3333 7.2795 11.3333 6.66667C11.3333 6.05383 11.2126 5.447 10.9781 4.88081C10.7436 4.31462 10.3998 3.80017 9.9665 3.36683C9.53316 2.93349 9.01871 2.58975 8.45252 2.35523C7.88634 2.12071 7.2795 2 6.66667 2C6.05383 2 5.447 2.12071 4.88081 2.35523C4.31462 2.58975 3.80017 2.93349 3.36683 3.36683C2.93349 3.80017 2.58975 4.31462 2.35523 4.88081C2.12071 5.447 2 6.05383 2 6.66667Z"
                                  stroke="#D70018"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                ></path>{" "}
                                <path
                                  d="M14 14L10 10"
                                  stroke="#D70018"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                ></path>
                              </svg>{" "}
                              <p className="mr-1">Có phải bạn muốn tìm</p>
                            </div>{" "}
                            <div className="list-cate"></div>
                          </div>{" "}
                          <div className="product-box mt-2">
                            <div className="title-box">
                              <svg
                                width={15}
                                xmlns="http://www.w3.org/2000/svg"
                                xmlnsXlink="http://www.w3.org/1999/xlink"
                                x="0px"
                                y="0px"
                                viewBox="0 0 92.27 122.88"
                              >
                                <style>{`
                  .st0 {
                    fill-rule: evenodd;
                    clip-rule: evenodd;
                    fill: #ec6f59;
                  }
                  .st1 {
                    fill-rule: evenodd;
                    clip-rule: evenodd;
                    fill: #fad15c;
                  }
  `}</style>{" "}
                                <g>
                                  <path
                                    d="M18.61,54.89C15.7,28.8,30.94,10.45,59.52,0C42.02,22.71,74.44,47.31,76.23,70.89 c4.19-7.15,6.57-16.69,7.04-29.45c21.43,33.62,3.66,88.57-43.5,80.67c-4.33-0.72-8.5-2.09-12.3-4.13C10.27,108.8,0,88.79,0,69.68 C0,57.5,5.21,46.63,11.95,37.99C12.85,46.45,14.77,52.76,18.61,54.89L18.61,54.89z"
                                    className="st0"
                                  ></path>{" "}
                                  <path
                                    d="M33.87,92.58c-4.86-12.55-4.19-32.82,9.42-39.93c0.1,23.3,23.05,26.27,18.8,51.14 c3.92-4.44,5.9-11.54,6.25-17.15c6.22,14.24,1.34,25.63-7.53,31.43c-26.97,17.64-50.19-18.12-34.75-37.72 C26.53,84.73,31.89,91.49,33.87,92.58L33.87,92.58z"
                                    className="st1"
                                  ></path>
                                </g>
                              </svg>{" "}
                              <p className="mr-1">Sản phẩm gợi ý</p>
                            </div>
                          </div>
                        </div>
                      </div>{" "}
                      <div className="is-hidden">
                        <span id="btn-close-search">×</span>
                      </div>{" "}
                      <div
                        className="suggest-search"
                        style={{ display: "none" }}
                      ></div>
                    </div>
                  </form>{" "}
                  <div className="header-overlay"></div>
                </div>{" "}
                <Link
                  href="tel:18002097"
                  className="item-about about-1 about-contact"
                >
                  <div className="about__box-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 30.83 30.94"
                      width={24}
                      height={24}
                    >
                      <defs>
                        <style>{`
                  .cls-1 {
                    fill: none;
                    stroke: #fff;
                    stroke-linecap: round;
                    stroke-linejoin: round;
                    stroke-width: 1.8px;
                  }
  `}</style>
                      </defs>{" "}
                      <g id="Layer_2" data-name="Layer 2">
                        <g id="Layer_1-2" data-name="Layer 1">
                          <path
                            d="M6.78,20.27a31,31,0,0,0,10.29,8.06A15.91,15.91,0,0,0,22.82,30h.41a4.77,4.77,0,0,0,3.7-1.59,0,0,0,0,0,0,0,14.62,14.62,0,0,1,1.17-1.2c.28-.28.57-.56.85-.85A2.91,2.91,0,0,0,29,22L25.33,18.4a2.94,2.94,0,0,0-2.13-1,3.07,3.07,0,0,0-2.15,1l-2.16,2.17c-.2-.12-.4-.22-.6-.32a6.74,6.74,0,0,1-.66-.36,22.82,22.82,0,0,1-5.47-5A13.11,13.11,0,0,1,10.32,12c.56-.52,1.09-1.05,1.61-1.58l.55-.56a3.07,3.07,0,0,0,1-2.17,3.08,3.08,0,0,0-1-2.18l-1.8-1.8L10.07,3c-.4-.41-.82-.83-1.23-1.21A3,3,0,0,0,6.72.9a3.07,3.07,0,0,0-2.15.94L2.31,4.09a4.64,4.64,0,0,0-1.38,3,11.09,11.09,0,0,0,.84,4.83,28.11,28.11,0,0,0,5,8.37Z"
                            className="cls-1"
                          ></path>
                        </g>
                      </g>
                    </svg>
                  </div>{" "}
                  <div className="about__box-content">
                    <p className="title mb-0">
                      Gọi mua hàng
                      <br />
                      <strong>1800.2097</strong>
                    </p>
                  </div>
                </Link>{" "}
                <Link
                  rel="noopener"
                  target="_blank"
                  href="https://cellphones.com.vn/dia-chi-cua-hang"
                  className="item-about about-2 about-store"
                >
                  <div className="about__box-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 23.22 30.36"
                      width={25}
                      height={25}
                    >
                      <defs>
                        <style>{`
                  .cls-1 {
                    fill: none;
                    stroke: #fff;
                    stroke-linecap: round;
                    stroke-linejoin: round;
                    stroke-width: 1.8px;
                  }
  `}</style>
                      </defs>{" "}
                      <g id="Layer_2" data-name="Layer 2">
                        <g id="Layer_1-2" data-name="Layer 1">
                          <path
                            d="M11.61.9A10.77,10.77,0,0,0,.9,11.69C.9,20.14,10.6,28.87,11,29.23a.87.87,0,0,0,1.18,0c.42-.36,10.12-9.09,10.12-17.54A10.77,10.77,0,0,0,11.61.9Z"
                            className="cls-1"
                          ></path>{" "}
                          <path
                            d="M11.61,16.35a4.74,4.74,0,1,1,4.74-4.74,4.75,4.75,0,0,1-4.74,4.74Z"
                            className="cls-1"
                          ></path>
                        </g>
                      </g>
                    </svg>
                  </div>{" "}
                  <div className="about__box-content">
                    <p className="title mb-0">
                      Cửa hàng
                      <br />
                      gần bạn
                    </p>
                  </div>
                </Link>{" "}
                <Link
                  rel="noopener"
                  target="_blank"
                  href="https://smember.com.vn/order?company_id=cellphones"
                  className="item-about about-3 about-delivery-tracking"
                >
                  <div className="about__box-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 44.22 25.85"
                      height={24}
                    >
                      <defs>
                        <style>{`
                  .cls-1,
                  .cls-2,
                  .cls-3 {
                    fill: none;
                    stroke: #fff;
                    stroke-linecap: round;
                    stroke-linejoin: round;
                  }
                  .cls-1 {
                    stroke-width: 1.66px;
                  }
                  .cls-2 {
                    stroke-width: 1.66px;
                  }
                  .cls-3 {
                    stroke-width: 1.8px;
                  }
  `}</style>
                      </defs>{" "}
                      <g id="Layer_2" data-name="Layer 2">
                        <g id="Layer_1-2" data-name="Layer 1">
                          <circle
                            cx="7.66"
                            cy="22.02"
                            r={3}
                            className="cls-1"
                          ></circle>{" "}
                          <circle
                            cx="24.79"
                            cy="22.02"
                            r={3}
                            className="cls-2"
                          ></circle>{" "}
                          <path
                            d="M28.61,22h4.13a1.44,1.44,0,0,0,1.44-1.44v-6"
                            className="cls-3"
                          ></path>{" "}
                          <path
                            d="M27.12.9H14.82a1.44,1.44,0,0,0-1.44,1.44V20.58A1.44,1.44,0,0,0,14.82,22h6.29"
                            className="cls-3"
                          ></path>{" "}
                          <path
                            d="M10.27,5.92H6.75A2.65,2.65,0,0,0,4.54,7.11L1.33,12A2.64,2.64,0,0,0,.9,13.47v6.46A2.1,2.1,0,0,0,3,22h.75"
                            className="cls-3"
                          ></path>{" "}
                          <path
                            d="M34.18,3.47V2.34A1.44,1.44,0,0,0,32.74.9H25.08"
                            className="cls-3"
                          ></path>{" "}
                          <line
                            x1="43.32"
                            y1="6.97"
                            x2="32.57"
                            y2="6.97"
                            className="cls-3"
                          ></line>{" "}
                          <line
                            x1="40.5"
                            y1="11.05"
                            x2="32.57"
                            y2="11.05"
                            className="cls-3"
                          ></line>{" "}
                          <line
                            x1="42.09"
                            y1="16.33"
                            x2="38.07"
                            y2="16.33"
                            className="cls-3"
                          ></line>
                        </g>
                      </g>
                    </svg>
                  </div>{" "}
                  <div className="about__box-content">
                    <p className="title mb-0">
                      Tra cứu
                      <br />
                      đơn hàng
                    </p>
                  </div>
                </Link>{" "}
                <Link
                  href="javascript:void(0)"
                  className="item-about about-4 about-cart"
                >
                  <div className="about__box-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 28.95 35.07"
                      width={25}
                      height={25}
                    >
                      <defs>
                        <style>{`
                  .cls-1 {
                    fill: none;
                    stroke: #fff;
                    stroke-linecap: round;
                    stroke-linejoin: round;
                    stroke-width: 1.8px;
                  }
  `}</style>
                      </defs>{" "}
                      <g id="Layer_2" data-name="Layer 2">
                        <g id="Layer_1-2" data-name="Layer 1">
                          <path
                            d="M10,10.54V5.35A4.44,4.44,0,0,1,14.47.9h0a4.45,4.45,0,0,1,4.45,4.45v5.19"
                            className="cls-1"
                          ></path>{" "}
                          <path
                            d="M23.47,34.17h-18A4.58,4.58,0,0,1,.91,29.24L2.5,8.78A1.44,1.44,0,0,1,3.94,7.46H25a1.43,1.43,0,0,1,1.43,1.32L28,29.24A4.57,4.57,0,0,1,23.47,34.17Z"
                            className="cls-1"
                          ></path>
                        </g>
                      </g>
                    </svg>
                  </div>{" "}
                  <div className="about__box-content">
                    <p className="title mb-0">
                      Giỏ
                      <br />
                      hàng
                    </p>{" "}
                    <span id="items_in_cart">2</span>
                  </div>
                </Link>{" "}
                <div className="header-item-smember smember-laptop">
                  <svg
                    width={22}
                    height={22}
                    viewBox="0 0 22 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M20.1663 11C20.1663 5.93743 16.0623 1.83337 10.9997 1.83337C5.93706 1.83337 1.83301 5.93743 1.83301 11C1.83301 16.0627 5.93706 20.1667 10.9997 20.1667C16.0623 20.1667 20.1663 16.0627 20.1663 11Z"
                      stroke="white"
                      strokeWidth="1.5"
                    ></path>{" "}
                    <path
                      d="M13.75 9.16675C13.75 10.6855 12.5188 11.9167 11 11.9167C9.48124 11.9167 8.25 10.6855 8.25 9.16675C8.25 7.64796 9.48124 6.41675 11 6.41675C12.5188 6.41675 13.75 7.64796 13.75 9.16675Z"
                      stroke="white"
                      strokeWidth="1.5"
                    ></path>{" "}
                    <path
                      d="M16.5 18.3334C16.5 16.3084 14.0376 14.6667 11 14.6667C7.96243 14.6667 5.5 16.3084 5.5 18.3334"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    ></path>
                  </svg>{" "}
                  <span>Toan</span>
                </div>{" "}
                <div className="header-item-smember smember-mobile">
                  <svg
                    width={22}
                    height={22}
                    viewBox="0 0 22 22"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M20.1663 11C20.1663 5.93743 16.0623 1.83337 10.9997 1.83337C5.93706 1.83337 1.83301 5.93743 1.83301 11C1.83301 16.0627 5.93706 20.1667 10.9997 20.1667C16.0623 20.1667 20.1663 16.0627 20.1663 11Z"
                      stroke="white"
                      strokeWidth="1.5"
                    ></path>{" "}
                    <path
                      d="M13.75 9.16675C13.75 10.6855 12.5188 11.9167 11 11.9167C9.48124 11.9167 8.25 10.6855 8.25 9.16675C8.25 7.64796 9.48124 6.41675 11 6.41675C12.5188 6.41675 13.75 7.64796 13.75 9.16675Z"
                      stroke="white"
                      strokeWidth="1.5"
                    ></path>{" "}
                    <path
                      d="M16.5 18.3334C16.5 16.3084 14.0376 14.6667 11 14.6667C7.96243 14.6667 5.5 16.3084 5.5 18.3334"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    ></path>
                  </svg>{" "}
                  <span>Toan</span>
                </div>
              </nav>
            </header>{" "}
            <div className="clear"></div>{" "}
            <div className="modal-noti" data-v-4c858671="">
              <div
                className="modal-overlay"
                style={{ display: "none" }}
                data-v-4c858671=""
              ></div>
            </div>{" "}
            <div className="modal-noti" data-v-18d26ba4="">
              <div
                className="modal-overlay"
                style={{ display: "none" }}
                data-v-18d26ba4=""
              ></div>
            </div>
          </div>{" "}
          <div
            data-fetch-key="data-v-cd7a6f12:0"
            className="super-cart-container"
            data-v-cd7a6f12=""
            data-v-1546f1ba=""
          >
            <div className="cart-header" data-v-9572cbae="" data-v-cd7a6f12="">
              <div className="go-back" data-v-9572cbae="">
                <p className="title" data-v-9572cbae="">
                  Hoàn tất đơn hàng
                </p>{" "}
                <div data-v-9572cbae=""></div>
              </div>
            </div>{" "}
            <div className="mt-2" data-v-cd7a6f12="">
              <div className="block-box container" data-v-cd7a6f12="">
                <div
                  className="order-status__wrapper"
                  data-v-404bf1e2=""
                  data-v-cd7a6f12=""
                >
                  <div
                    className="order-status"
                    style={{ backgroundColor: "rgba(255, 193, 7, 0.12)" }}
                    data-v-404bf1e2=""
                  >
                    <div
                      className="order-status__img"
                      style={{ width: "100px" }}
                      data-v-404bf1e2=""
                    >
                      <Image
                        width={110}
                        height={150}
                        src="https://static-cart.cellphones.com.vn/cart/_nuxt/img/cart-pending.a7dba4c.svg"
                        alt="cart status"
                        data-v-404bf1e2=""
                      />
                    </div>{" "}
                    <div className="order-status__title" data-v-404bf1e2="">
                      <p style={{ color: "#B78103" }} data-v-404bf1e2="">
                        Đơn hàng đang xử lý
                      </p>{" "}
                      <span data-v-404bf1e2="">
                        CellphoneS dự kiến giao hàng cho bạn trước 21:00
                        02/06/2026
                      </span>
                    </div>
                  </div>
                </div>{" "}
                <div
                  className="info-order"
                  data-v-9b8e8d10=""
                  data-v-cd7a6f12=""
                >
                  <p data-v-9b8e8d10="">Thông tin đơn hàng</p>{" "}
                  <div className="info-order__main" data-v-9b8e8d10="">
                    <div className="info-order__block" data-v-9b8e8d10="">
                      <div className="info-order__item" data-v-9b8e8d10="">
                        <p className="info-order__title" data-v-9b8e8d10="">
                          Mã đơn hàng
                        </p>{" "}
                        <p className="info-order__value" data-v-9b8e8d10="">
                          WB0304543033
                        </p>
                      </div>
                    </div>{" "}
                    <hr data-v-9b8e8d10="" />{" "}
                    <div className="info-order__block" data-v-9b8e8d10="">
                      <div className="info-order__item" data-v-9b8e8d10="">
                        <p className="info-order__title" data-v-9b8e8d10="">
                          Số lượng sản phẩm
                        </p>{" "}
                        <p className="info-order__value" data-v-9b8e8d10="">
                          03
                        </p>
                      </div>{" "}
                      <div className="info-order__item" data-v-9b8e8d10="">
                        <p className="info-order__title" data-v-9b8e8d10="">
                          Tổng tiền hàng
                        </p>{" "}
                        <p className="info-order__value" data-v-9b8e8d10="">
                          1.620.000đ
                        </p>
                      </div>{" "}
                      <div className="info-order__item" data-v-9b8e8d10="">
                        <p className="info-order__title" data-v-9b8e8d10="">
                          Phí vận chuyển
                        </p>{" "}
                        <p className="info-order__value" data-v-9b8e8d10="">
                          Miễn phí
                        </p>
                      </div>{" "}
                      <div className="info-order__item" data-v-9b8e8d10="">
                        <p className="info-order__title" data-v-9b8e8d10="">
                          Phương thức thanh toán
                        </p>{" "}
                        <p className="info-order__text" data-v-9b8e8d10="">
                          Thanh toán khi nhận hàng
                        </p>
                      </div>
                    </div>{" "}
                    <hr data-v-9b8e8d10="" />{" "}
                    <div className="info-order__block" data-v-9b8e8d10="">
                      <div className="info-order__item" data-v-9b8e8d10="">
                        <p
                          className="info-order__title info-order__title--weight"
                          data-v-9b8e8d10=""
                        >
                          Cần thanh toán
                        </p>{" "}
                        <p
                          className="info-order__value info-order__value--red"
                          data-v-9b8e8d10=""
                        >
                          1.620.000đ
                        </p>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div
                  className="address-quote"
                  data-v-077cf154=""
                  data-v-cd7a6f12=""
                >
                  <p data-v-077cf154="">Thông tin nhận hàng</p>{" "}
                  <div className="address-quote__main" data-v-077cf154="">
                    <div className="address-quote__block" data-v-077cf154="">
                      <div className="address-quote__item" data-v-077cf154="">
                        <p className="address-quote__title" data-v-077cf154="">
                          Khách hàng
                        </p>{" "}
                        <p className="address-quote__value" data-v-077cf154="">
                          <span
                            className="level"
                            style={{
                              color: "#E737B7",
                              border: "1px solid #E737B7",
                              whiteSpace: "nowrap",
                            }}
                            data-v-04f8aa41=""
                            data-v-077cf154=""
                          >
                            S-NULL
                          </span>
                          Tran Van Toan
                        </p>
                      </div>{" "}
                      <div className="address-quote__item" data-v-077cf154="">
                        <p className="address-quote__title" data-v-077cf154="">
                          Số điện thoại
                        </p>{" "}
                        <p className="address-quote__value" data-v-077cf154="">
                          0792106261
                        </p>
                      </div>{" "}
                      <div className="address-quote__item" data-v-077cf154="">
                        <p className="address-quote__title" data-v-077cf154="">
                          Email
                        </p>{" "}
                        <p className="address-quote__value" data-v-077cf154="">
                          kiiriitoo129@gmail.com
                        </p>
                      </div>{" "}
                      <div className="address-quote__item" data-v-077cf154="">
                        <p className="address-quote__title" data-v-077cf154="">
                          Nhận hàng tại
                        </p>{" "}
                        <p className="address-quote__value" data-v-077cf154="">
                          Gà Mía Hương Kiên, Thị trấn Tây Đằng, Huyện Ba Vì, Hà
                          Nội
                        </p>
                      </div>{" "}
                      <div className="address-quote__item" data-v-077cf154="">
                        <p className="address-quote__title" data-v-077cf154="">
                          Người nhận
                        </p>{" "}
                        <p className="address-quote__value" data-v-077cf154="">
                          Tran Van Toan - 0792106261
                        </p>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div data-v-cd7a6f12="">
                  <div
                    className="view-list__main"
                    data-v-e71e10ba=""
                    data-v-cd7a6f12=""
                  >
                    <p data-v-e71e10ba="">Danh sách sản phẩm</p>{" "}
                    <div data-v-e71e10ba="" className="view-list">
                      <div data-v-e71e10ba="" className="view-list__wrapper">
                        <div data-v-e71e10ba="" className="item">
                          <div data-v-e71e10ba="" className="item__main">
                            <Image
                              width={100}
                              height={100}
                              data-v-e71e10ba=""
                              src="https://cdn2.cellphones.com.vn/100x100,webp,q100/media/catalog/product/t/a/tai-nghe-apple-earpods-usb-c_1__1.png"
                              alt="Tai nghe Apple EarPods USB-C MYQY3ZA/A | Chính hãng Apple Việt Nam"
                              loading="lazy"
                              className="item__img"
                            />{" "}
                            <div data-v-e71e10ba="" className="item__info">
                              <p data-v-e71e10ba="" className="item__name">
                                Tai nghe Apple EarPods USB-C MYQY3ZA/A | Chính
                                hãng Apple Việt Nam
                              </p>{" "}
                              <div data-v-e71e10ba="" className="item__price">
                                <div data-v-e71e10ba="">
                                  <div
                                    data-v-e71e10ba=""
                                    className="block-box-price"
                                  >
                                    <span
                                      className="title-price"
                                      style={{ display: "none" }}
                                    >
                                      :
                                    </span>{" "}
                                    <div className="box-info__box-price">
                                      <p className="product__price--show">
                                        540.000đ
                                      </p>
                                    </div>
                                  </div>
                                </div>{" "}
                                <p data-v-e71e10ba="">
                                  Số lượng:
                                  <span
                                    data-v-e71e10ba=""
                                    className="text-danger"
                                  >
                                    3
                                  </span>
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div className="app-downloader" data-v-cd7a6f12="">
                  <p style={{ textAlign: "center" }} data-v-cd7a6f12="">
                    Tra cứu và theo dõi đơn hàng tiện lợi trên ứng dụng
                    CellphoneS
                  </p>{" "}
                  <div className="app-downloader__content" data-v-cd7a6f12="">
                    <Image
                      width={200}
                      height={200}
                      src="https://cdn2.cellphones.com.vn/200x,webp/media/wysiwyg/Web/Logo/QR_appGeneral-v2.png"
                      alt="QR tải app"
                      loading="lazy"
                      className="app-downloader__qr"
                      data-v-cd7a6f12=""
                    />{" "}
                    <div className="app-downloader__stores" data-v-cd7a6f12="">
                      <Link
                        href="https://play.google.com/store/apps/details?id=vn.com.cellphones.android.smember"
                        rel="nofollow"
                        className="p-1"
                        data-v-cd7a6f12=""
                      >
                        <Image
                          width={200}
                          height={59}
                          src="https://cdn2.cellphones.com.vn/200x,webp/media/wysiwyg/downloadANDROID.png"
                          alt="Tải app từ Google Play"
                          loading="lazy"
                          data-v-cd7a6f12=""
                        />
                      </Link>{" "}
                      <Link
                        href="https://apps.apple.com/vn/app/smember/id6502395577?l=vi"
                        rel="nofollow"
                        className="p-1"
                        data-v-cd7a6f12=""
                      >
                        <Image
                          width={200}
                          height={67}
                          src="https://cdn2.cellphones.com.vn/200x,webp/media/wysiwyg/downloadiOS.png"
                          alt="Tải app từ App Store"
                          loading="lazy"
                          data-v-cd7a6f12=""
                        />
                      </Link>
                    </div>
                  </div>
                </div>{" "}
                <div data-v-34c55350="" data-v-cd7a6f12="">
                  <div className="bottom-button-success" data-v-34c55350="">
                    <div className="d-flex" data-v-34c55350="">
                      <Link
                        href="https://cellphones.com.vn/"
                        className="btn button__check-order"
                        data-v-34c55350=""
                      >
                        Tiếp tục mua hàng
                      </Link>{" "}
                      <Link
                        href="https://smember.com.vn//order/order-detail?order-id=WB0304543033&amp;_gl=1*a4lb6j*_gcl_au*MjMxNDc4OTMyLjE3NzU0NjM3MTU.*_ga*MjgxMTg3NzA4LjE3NzU0NjM3MTU.*_ga_QLK8WFHNK9*czE3ODAzMDUzMjckbzY0JGcxJHQxNzgwMzA1NDE5JGo1NyRsMCRoMTA5NjQ4NzI0OA.."
                        className="btn button__go-home"
                        data-v-34c55350=""
                      >
                        Kiểm tra đơn hàng
                      </Link>
                    </div>
                  </div>{" "}
                  <div className="clear" data-v-34c55350=""></div>
                </div>
              </div>
            </div>{" "}
            <div data-v-cd7a6f12=""></div>
          </div>{" "}
          <div data-v-1546f1ba=""></div>{" "}
          <button
            id="backToTop"
            title="Back to top"
            className="btn-back-to-top button__back-to-top"
            data-v-1546f1ba=""
          >
            <svg
              aria-hidden="true"
              focusable="false"
              data-prefix="fas"
              data-icon="chevron-up"
              role="img"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
              className="icon-up svg-inline--fa fa-chevron-up fa-w-14"
            >
              <path
                fill="currentColor"
                d="M240.971 130.524l194.343 194.343c9.373 9.373 9.373 24.569 0 33.941l-22.667 22.667c-9.357 9.357-24.522 9.375-33.901.04L224 227.495 69.255 381.516c-9.379 9.335-24.544 9.317-33.901-.04l-22.667-22.667c-9.373-9.373-9.373-24.569 0-33.941L207.03 130.525c9.372-9.373 24.568-9.373 33.941-.001z"
                className=""
              ></path>
            </svg>{" "}
            <strong>Lên đầu</strong>
          </button>
        </div>
      </div>
    </div>
  );
}
