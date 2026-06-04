import Image from "next/image";
import Link from "next/link";
export default function General() {
  return (
    <div className="min-w-0 flex-auto">
      <div className="px-1x-small tablet:px-0 w-full">
        <div className="w-full"></div>
        <div className="w-full">
          <div className="gap-1x-small p-1x-small rounded-base border-info-400 bg-info-50 text-info-500 mb-1x-small tablet:mb-small flex min-h-[56px] items-center border-[1px]">
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth={2}
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
              height={24}
              width={24}
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"></path>
              <path d="M12 9h.01"></path>
              <path d="M11 12h1v4h1"></path>
            </svg>
            <span className="flex-1 text-base font-medium text-neutral-800">
              Đăng ký S-Business để nhận ưu đãi đặc quyền!
            </span>
            <div className="shrink-0">
              <button
                data-slot="button"
                className="cpsui:flex cpsui:items-center cpsui:justify-center cpsui:gap-2x-small cpsui:cursor-pointer cpsui:disabled:cursor-not-allowed cpsui:border cpsui:border-[1px] cpsui:text-base cpsui:px-medium cpsui:py-1x-small cpsui:min-h-[40px] cpsui:rounded-base cpsui:border-pure-white cpsui:text-info-500 cpsui:bg-pure-white cpsui:hover:border-neutral-50 cpsui:hover:bg-neutral-50 cpsui:disabled:border-pure-white cpsui:disabled:text-black-300 cpsui:disabled:bg-pure-white click_dangky_sbusiness border-none bg-transparent font-medium hover:bg-transparent"
              >
                Đăng ký ngay
              </button>
            </div>
            <div className="">
              <div className="w-2x-large h-2x-large flex cursor-pointer items-center justify-center">
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  className="text-neutral-900"
                  height={16}
                  width={16}
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="m289.94 256 95-95A24 24 0 0 0 351 127l-95 95-95-95a24 24 0 0 0-34 34l95 95-95 95a24 24 0 1 0 34 34l95-95 95 95a24 24 0 0 0 34-34z"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full">
          <div className="gap-1x-small p-1x-small rounded-base border-info-400 bg-info-50 text-info-500 mb-1x-small tablet:mb-small flex min-h-[56px] items-center border-[1px]">
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth={2}
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
              height={24}
              width={24}
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"></path>
              <path d="M12 9h.01"></path>
              <path d="M11 12h1v4h1"></path>
            </svg>
            <span className="flex-1 text-base font-medium text-neutral-800">
              Thêm địa chỉ để đặt đơn hàng nhanh hơn.
            </span>
            <div className="shrink-0">
              <button
                data-slot="button"
                className="cpsui:flex cpsui:items-center cpsui:justify-center cpsui:gap-2x-small cpsui:cursor-pointer cpsui:disabled:cursor-not-allowed cpsui:border cpsui:border-[1px] cpsui:text-base cpsui:px-medium cpsui:py-1x-small cpsui:min-h-[40px] cpsui:rounded-base cpsui:border-pure-white cpsui:text-info-500 cpsui:bg-pure-white cpsui:hover:border-neutral-50 cpsui:hover:bg-neutral-50 cpsui:disabled:border-pure-white cpsui:disabled:text-black-300 cpsui:disabled:bg-pure-white border-none bg-transparent font-medium hover:bg-transparent"
              >
                Thêm địa chỉ
              </button>
            </div>
            <div className="">
              <div className="w-2x-large h-2x-large flex cursor-pointer items-center justify-center">
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  className="text-neutral-900"
                  height={16}
                  width={16}
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="m289.94 256 95-95A24 24 0 0 0 351 127l-95 95-95-95a24 24 0 0 0-34 34l95 95-95 95a24 24 0 1 0 34 34l95-95 95 95a24 24 0 0 0 34-34z"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="gap-small grid w-full grid-cols-6">
          <div className="p-small tablet:p-medium bg-pure-white rounded-1x-large tablet:order-3 laptop:col-span-3 w1200:col-span-4 order-2 col-span-6">
            <div className="flex w-full items-center justify-between">
              <div className="text-medium font-bold">Đơn hàng gần đây</div>
              <Link
                className="link-action gap-2x-small font-regular text-small text-info-500 flex shrink-0 items-center"
                href="/order"
                style={{ display: "none" }}
              >
                Xem tất cả
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  height={16}
                  width={16}
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9 6l6 6l-6 6"></path>
                </svg>
              </Link>
            </div>
            <div className="mt-1x-small tablet:mt-small w-full">
              <div className="gap-1x-small tablet:gap-small mt-1x-small tablet:mt-small flex h-full w-full flex-col overflow-hidden">
                <Link
                  className="bg-pure-white gap-1x-small px-1x-small py-2x-small tablet:px-medium tablet:py-1x-small rounded-base flex w-full cursor-pointer flex-col border border-neutral-200"
                  href="order/order-detail?order-id=00056S2503001570"
                >
                  <div className="gap-2x-small flex w-full items-start justify-between">
                    <div className="tablet:flex-row gap-3x-small tablet:items-center text-small tablet:text-base font-regular flex flex-col flex-wrap text-neutral-500">
                      <span>
                        Đơn hàng:
                        <strong className="text-neutral-800">
                          #00056S2503001570
                        </strong>
                      </span>
                      <span className="mx-1x-small tablet:inline-block hidden h-[7px] w-[7px] rounded-full bg-neutral-200"></span>
                      <span>
                        Ngày đặt hàng:
                        <strong className="text-neutral-800">21/03/2025</strong>
                      </span>
                    </div>
                    <div
                      className="status-tag px-2x-small py-3x-small rounded-small text-small shrink-0 font-medium"
                      style={{
                        color: "rgb(27, 76, 47)",
                        backgroundColor: "rgb(223, 249, 232)",
                      }}
                    >
                      Đã nhận hàng
                    </div>
                  </div>
                  <div className="tablet:items-center gap-2x-small laptop:flex-nowrap flex w-full flex-wrap justify-between">
                    <div className="gap-2x-small tablet:gap-1x-small flex">
                      <div className="gap-3x-small flex flex-col">
                        <div className="text-small tablet:text-base line-clamp-2 font-bold text-ellipsis">
                          CHAI VỆ SINH MÀN HÌNH HYPERWORK HPW-C02
                        </div>
                        <div className="gap-2x-small flex flex-wrap items-center">
                          <span className="text-small font-bold">0đ</span>
                        </div>
                        <div className="text-small py-3x-small px-2x-small rounded-1x-small w-fit bg-cyan-100 text-center font-medium text-cyan-900">
                          Đã xuất VAT
                        </div>
                      </div>
                    </div>
                    <div className="tablet:w-auto gap-3x-small flex w-full flex-auto shrink-0 flex-col items-end">
                      <div className="gap-3x-small flex items-end">
                        <span className="text-small font-regular text-neutral-800">
                          Tổng thanh toán:
                        </span>
                        <span className="text-primary-500 text-base font-bold">
                          0đ
                        </span>
                      </div>
                      <div className="text-small gap-3x-small -mr-3x-small flex items-center font-medium text-neutral-900">
                        Xem chi tiết
                        <svg
                          stroke="currentColor"
                          fill="none"
                          strokeWidth={2}
                          viewBox="0 0 24 24"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          height={16}
                          width={16}
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M9 6l6 6l-6 6"></path>
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
                <Link
                  className="bg-pure-white gap-1x-small px-1x-small py-2x-small tablet:px-medium tablet:py-1x-small rounded-base flex w-full cursor-pointer flex-col border border-neutral-200"
                  href="order/order-detail?order-id=00056S2502000262"
                >
                  <div className="gap-2x-small flex w-full items-start justify-between">
                    <div className="tablet:flex-row gap-3x-small tablet:items-center text-small tablet:text-base font-regular flex flex-col flex-wrap text-neutral-500">
                      <span>
                        Đơn hàng:
                        <strong className="text-neutral-800">
                          #00056S2502000262
                        </strong>
                      </span>
                      <span className="mx-1x-small tablet:inline-block hidden h-[7px] w-[7px] rounded-full bg-neutral-200"></span>
                      <span>
                        Ngày đặt hàng:
                        <strong className="text-neutral-800">04/02/2025</strong>
                      </span>
                    </div>
                    <div
                      className="status-tag px-2x-small py-3x-small rounded-small text-small shrink-0 font-medium"
                      style={{
                        color: "rgb(27, 76, 47)",
                        backgroundColor: "rgb(223, 249, 232)",
                      }}
                    >
                      Đã nhận hàng
                    </div>
                  </div>
                  <div className="tablet:items-center gap-2x-small laptop:flex-nowrap flex w-full flex-wrap justify-between">
                    <div className="gap-2x-small tablet:gap-1x-small flex">
                      <Image
                        alt="MÀN HÌNH MSI MP251 E2 25 120HZ (FHD/IPS/120HZ/1MS/LOA)"
                        title="MÀN HÌNH MSI MP251 E2 25 120HZ (FHD/IPS/120HZ/1MS/LOA)"
                        loading="lazy"
                        width={356}
                        height={356}
                        decoding="async"
                        data-nimg="1"
                        className="tablet:w-[64px] tablet:h-[64px] h-[54px] w-[54px] shrink-0 object-contain"
                        src="https://cdn2.cellphones.com.vn/356x356/media/catalog/product/g/r/group_179_3_5.png"
                        style={{ color: "transparent" }}
                      />
                      <div className="gap-3x-small flex flex-col">
                        <div className="text-small tablet:text-base line-clamp-2 font-bold text-ellipsis">
                          MÀN HÌNH MSI MP251 E2 25 120HZ (FHD/IPS/120HZ/1MS/LOA)
                        </div>
                        <div className="gap-2x-small flex flex-wrap items-center">
                          <span className="text-small font-bold">
                            2.990.000đ
                          </span>
                        </div>
                        <div className="text-1x-small tablet:text-small font-regular text-neutral-800">
                          Cùng 1 sản phẩm khác
                        </div>
                        <div className="text-small py-3x-small px-2x-small rounded-1x-small w-fit bg-cyan-100 text-center font-medium text-cyan-900">
                          Đã xuất VAT
                        </div>
                      </div>
                    </div>
                    <div className="tablet:w-auto gap-3x-small flex w-full flex-auto shrink-0 flex-col items-end">
                      <div className="gap-3x-small flex items-end">
                        <span className="text-small font-regular text-neutral-800">
                          Tổng thanh toán:
                        </span>
                        <span className="text-primary-500 text-base font-bold">
                          2.380.000đ
                        </span>
                      </div>
                      <div className="text-small gap-3x-small -mr-3x-small flex items-center font-medium text-neutral-900">
                        Xem chi tiết
                        <svg
                          stroke="currentColor"
                          fill="none"
                          strokeWidth={2}
                          viewBox="0 0 24 24"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          height={16}
                          width={16}
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M9 6l6 6l-6 6"></path>
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div className="p-small tablet:p-medium bg-pure-white rounded-1x-large tablet:order-4 laptop:col-span-3 w1200:col-span-2 order-3 col-span-6">
            <div className="flex w-full items-center justify-between">
              <div className="text-medium font-bold">Ưu đãi của bạn</div>
              <Link
                className="link-action gap-2x-small font-regular text-small text-info-500 flex shrink-0 items-center"
                href="/promotion"
                style={{ display: "none" }}
              >
                Xem tất cả
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  height={16}
                  width={16}
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9 6l6 6l-6 6"></path>
                </svg>
              </Link>
            </div>
            <div className="mt-1x-small tablet:mt-small w-full">
              <div className="gap-1x-small tablet:gap-small mt-1x-small tablet:mt-small flex w-full flex-col">
                <div className="p-medium tablet:justify-center gap-medium tablet:gap-small bg-pure-white rounded-base flex w-full flex-col items-center">
                  <Image
                    alt="empty"
                    title="empty"
                    loading="lazy"
                    width={420}
                    height={312}
                    decoding="async"
                    data-nimg="1"
                    className="tablet:w-[140px] tablet:h-[104px] h-[65px] w-[88px] object-contain"
                    style={{ color: "transparent" }}
                    src="https://cdn-static.smember.com.vn/_next/static/media/empty.f8088c4d.png"
                  />
                  <div className="tablet:flex-row tablet:items-center text-small font-regular tablet:text-center flex flex-col flex-wrap justify-center text-center text-neutral-400">
                    <span className="mr-1x-small">Bạn chưa có ưu đãi nào.</span>
                    <Link
                      className="text-primary-500 shrink-0 hover:underline"
                      href="https://cellphones.com.vn"
                    >
                      Xem sản phẩm
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-1x-small tablet:mt-small w-full">
          <div className="p-small tablet:p-medium bg-pure-white rounded-1x-large tablet:order-2 laptop:col-span-3 w1200:col-span-4 order-4 col-span-6">
            <div className="flex w-full items-center justify-between">
              <div className="text-medium font-bold">Sản phẩm yêu thích</div>
              <button
                className="button-action gap-2x-small font-regular text-small text-info-500 flex shrink-0 cursor-pointer items-center select-none"
                style={{ display: "none" }}
              >
                Xem tất cả
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  height={16}
                  width={16}
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9 6l6 6l-6 6"></path>
                </svg>
              </button>
            </div>
            <div className="mt-1x-small tablet:mt-small w-full">
              <div
                dir="ltr"
                data-slot="scroll-area"
                className="cpsui:relative w-full"
                style={{
                  position: "relative",
                  // "--radix-scroll-area-corner-width": "0px",
                  // "--radix-scroll-area-corner-height": "0px",
                }}
              >
                <style>
                  {`[data-radix-scroll-area-viewport] {scrollbar - width}: none;
                      -ms-overflow-style: none;
                      -webkit-overflow-scrolling: touch;
                      }
                      [data-radix-scroll-area-viewport]::-webkit-scrollbar {display}: none;
                      }`}
                </style>
                <div
                  data-radix-scroll-area-viewport=""
                  data-slot="scroll-area-viewport"
                  className="cpsui:size-full cpsui:rounded-[inherit] cpsui:outline-none cpsui:transition-[color,box-shadow] cpsui:focus-visible:ring-[3px] cpsui:focus-visible:outline-1 cpsui:focus-visible:ring-ring/50"
                  style={{ overflow: "scroll hidden" }}
                >
                  <div style={{ minWidth: "100%", display: "table" }}>
                    <div className="p-medium tablet:justify-center gap-medium tablet:gap-small bg-pure-white rounded-base flex h-full w-full flex-col items-center">
                      <Image
                        alt="empty"
                        title="empty"
                        loading="lazy"
                        width={420}
                        height={312}
                        decoding="async"
                        data-nimg="1"
                        className="tablet:w-[140px] tablet:h-[104px] h-[65px] w-[88px] object-contain"
                        src="https://cdn-static.smember.com.vn/_next/static/media/empty.f8088c4d.png"
                        style={{ color: "transparent" }}
                      />
                      <div className="tablet:flex-row tablet:items-center text-small font-regular tablet:text-center flex flex-col flex-wrap justify-center text-center text-neutral-400">
                        <span className="mr-1x-small">
                          Bạn chưa có sản phẩm nào yêu thích? Hãy bắt đầu mua
                          sắm ngay nào!
                        </span>
                        <Link
                          className="text-primary-500 shrink-0 hover:underline"
                          href="https://cellphones.com.vn"
                        >
                          Mua sắm ngay
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-1x-small tablet:mt-small w-full">
          <div className="p-small tablet:p-medium bg-pure-white rounded-1x-large w-full">
            <div className="flex w-full items-center justify-between">
              <div className="text-medium font-bold">Chương trình nổi bật</div>
            </div>
            <div className="mt-1x-small tablet:mt-small w-full">
              <div className="w-full">
                <div
                  className="cpsui:relative cpsui:mb-4 w-full"
                  role="region"
                  aria-roledescription="carousel"
                  data-slot="carousel"
                >
                  <div
                    className="cpsui:overflow-hidden cpsui:h-full cpsui:-ml-4 -ml-small"
                    data-slot="carousel-content"
                  >
                    <div
                      className="cpsui:flex"
                      style={{
                        transform: "translate3d(0px, 0px, 0px)",
                      }}
                    >
                      <div
                        role="group"
                        aria-roledescription="slide"
                        data-slot="carousel-item"
                        className="cpsui:min-w-0 cpsui:shrink-0 cpsui:grow-0 cpsui:basis-11/12 cpsui:pl-4 mobile-large:basis-[50%] tablet:basis-1/3 !pl-small aspect-[23/10] basis-full"
                      >
                        <Link
                          target="_blank"
                          className="rounded-base inline-block h-full w-full overflow-hidden shadow-sm"
                          href="https://cellphones.com.vn/smember/promotion/s-student"
                        >
                          <Image
                            alt="SAY HI S-STUDENT &amp; S-TEACHER"
                            title="SAY HI S-STUDENT &amp; S-TEACHER"
                            loading="lazy"
                            width={690}
                            height={300}
                            decoding="async"
                            data-nimg="1"
                            className="h-full w-full object-cover"
                            src="https://cdn2.cellphones.com.vn/690x300/https://dashboard.cellphones.com.vn/storage/edu-uu-dai-sinh-vien.jpg"
                            style={{ color: "transparent" }}
                          />
                        </Link>
                      </div>
                      <div
                        role="group"
                        aria-roledescription="slide"
                        data-slot="carousel-item"
                        className="cpsui:min-w-0 cpsui:shrink-0 cpsui:grow-0 cpsui:basis-11/12 cpsui:pl-4 mobile-large:basis-[50%] tablet:basis-1/3 !pl-small aspect-[23/10] basis-full"
                      >
                        <Link
                          target="_blank"
                          className="rounded-base inline-block h-full w-full overflow-hidden shadow-sm"
                          href="https://cellphones.com.vn/mua-hang-online"
                        >
                          <Image
                            alt="ĐẶC QUYỀN ONLINE - ƯU ĐÃI ĐẾN 50%++"
                            title="ĐẶC QUYỀN ONLINE - ƯU ĐÃI ĐẾN 50%++"
                            loading="lazy"
                            width={690}
                            height={300}
                            decoding="async"
                            data-nimg="1"
                            className="h-full w-full object-cover"
                            src="https://cdn2.cellphones.com.vn/690x300/https://dashboard.cellphones.com.vn/storage/dac-quyen-online-home.jpg"
                            style={{ color: "transparent" }}
                          />
                        </Link>
                      </div>
                      <div
                        role="group"
                        aria-roledescription="slide"
                        data-slot="carousel-item"
                        className="cpsui:min-w-0 cpsui:shrink-0 cpsui:grow-0 cpsui:basis-11/12 cpsui:pl-4 mobile-large:basis-[50%] tablet:basis-1/3 !pl-small aspect-[23/10] basis-full"
                      >
                        <Link
                          target="_blank"
                          className="rounded-base inline-block h-full w-full overflow-hidden shadow-sm"
                          href="https://cellphones.com.vn/qua-tang-tri-an-khach-hang"
                        >
                          <Image
                            alt="MUA ĐIỆN THOẠI LAPTOP - TẶNG VOUCHER 10%"
                            title="MUA ĐIỆN THOẠI LAPTOP - TẶNG VOUCHER 10%"
                            loading="lazy"
                            width={690}
                            height={300}
                            decoding="async"
                            data-nimg="1"
                            className="h-full w-full object-cover"
                            src="https://cdn2.cellphones.com.vn/690x300/https://dashboard.cellphones.com.vn/storage/combo-voucher.png"
                            style={{ color: "transparent" }}
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="cpsui:absolute cpsui:-bottom-4 cpsui:left-1/2 cpsui:-translate-x-1/2">
                    <nav
                      role="navigation"
                      aria-label="pagination"
                      data-slot="pagination"
                      className="cpsui:mx-auto cpsui:flex cpsui:w-full cpsui:justify-center"
                    >
                      <ul
                        data-slot="pagination-content"
                        className="cpsui:flex cpsui:flex-row cpsui:items-center cpsui:gap-1"
                      >
                        <button className="cpsui:h-0.5 cpsui:cursor-pointer cpsui:rounded-full cpsui:transition-all cpsui:duration-200 cpsui:bg-primary-500 cpsui:w-4"></button>
                        <button className="cpsui:h-0.5 cpsui:cursor-pointer cpsui:rounded-full cpsui:transition-all cpsui:duration-200 cpsui:bg-neutral-300 cpsui:w-2"></button>
                        <button className="cpsui:h-0.5 cpsui:cursor-pointer cpsui:rounded-full cpsui:transition-all cpsui:duration-200 cpsui:bg-neutral-300 cpsui:w-2"></button>
                      </ul>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="tablet:hidden mt-1x-small tablet:mt-small w-full">
          <div className="p-small tablet:p-medium bg-pure-white rounded-1x-large w-full">
            <span className="pb-small gap-1x-small text-small tablet:font-regular tablet:text-medium flex w-full items-center text-neutral-500">
              Mua sắm dễ dàng - Ưu đãi ngập tràn cùng app CellphoneS
            </span>
            <div className="gap-small tablet:gap-medium flex items-center justify-center">
              <div className="rounded-base p-2x-small flex h-[100px] max-h-[100px] w-[100px] shrink-0 items-center justify-center bg-neutral-50">
                <Image
                  alt="Qr Install App"
                  title="Qr Install App"
                  loading="lazy"
                  width={300}
                  height={300}
                  decoding="async"
                  data-nimg="1"
                  className="h-[100%] w-[100%] object-contain"
                  style={{ color: "transparent" }}
                  src="https://cdn-static.smember.com.vn/_next/static/media/qr-install-app.c92a5dbb.webp"
                />
              </div>
              <div className="app-downloader__stores flex max-h-[100px] flex-col justify-center gap-2">
                <Link
                  href="https://play.google.com/store/apps/details?id=vn.com.cellphones.android.smember"
                  rel="nofollow"
                  className="p-0"
                >
                  <Image
                    alt="Tải app từ Google Play"
                    title="Tải app từ Google Play"
                    loading="lazy"
                    width={300}
                    height={44}
                    decoding="async"
                    data-nimg="1"
                    className="h-[auto] w-[150px] object-contain"
                    style={{ color: "transparent" }}
                    src="https://cdn2.cellphones.com.vn/200x,webp/media/wysiwyg/downloadANDROID.png"
                  />
                </Link>
                <Link
                  href="https://apps.apple.com/vn/app/smember/id6502395577?l=vi"
                  rel="nofollow"
                  className="p-0"
                >
                  <Image
                    alt="Tải app từ App Store"
                    title="Tải app từ App Store"
                    loading="lazy"
                    width={300}
                    height={44}
                    decoding="async"
                    data-nimg="1"
                    className="h-[auto] w-[150px] object-contain"
                    style={{ color: "transparent" }}
                    src="https://cdn2.cellphones.com.vn/200x,webp/media/wysiwyg/downloadiOS.png"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
