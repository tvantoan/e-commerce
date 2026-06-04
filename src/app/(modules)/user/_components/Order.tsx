import Image from "next/image";
import Link from "next/link";
export default function Order() {
  return (
    <div className="min-w-0 flex-auto">
      <div className="h-full w-full">
        <div className="tablet:hidden bg-pure-white relative flex h-[50px] w-full items-center justify-center">
          <div className="gap-2x-small flex items-center">
            <span className="text-medium font-bold">Lịch sử mua hàng</span>
          </div>
        </div>
        <div className="tablet:px-medium tablet:bg-pure-white tablet:rounded-1x-large relative h-full w-full px-0">
          <div className="tablet:top-[72px] sticky top-0 left-0 z-10 w-full">
            <div
              dir="ltr"
              data-slot="scroll-area"
              className="cpsui:relative bg-pure-white tablet:border-none w-full border border-neutral-200"
              style={{
                position: "relative",
              }}
            >
              <style>{`[data-radix-scroll-area-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-scroll-area-viewport]::-webkit-scrollbar{display:none}`}</style>
              <div
                data-radix-scroll-area-viewport=""
                data-slot="scroll-area-viewport"
                className="cpsui:size-full cpsui:rounded-[inherit] cpsui:outline-none cpsui:transition-[color,box-shadow] cpsui:focus-visible:ring-[3px] cpsui:focus-visible:outline-1 cpsui:focus-visible:ring-ring/50"
                style={{ overflow: "scroll hidden" }}
              >
                <div style={{ minWidth: "100%", display: "table" }}>
                  <div className="flex w-full">
                    <div className="py-small px-small text-primary-500 font-semi-bold after:bg-primary-500 relative flex min-w-[125px] shrink-0 cursor-pointer items-center justify-center text-base select-none after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:w-full">
                      Tất cả
                    </div>
                    <div className="py-small px-small font-regular relative flex min-w-[125px] shrink-0 cursor-pointer items-center justify-center text-base text-neutral-500 select-none">
                      Chờ xác nhận
                    </div>
                    <div className="py-small px-small font-regular relative flex min-w-[125px] shrink-0 cursor-pointer items-center justify-center text-base text-neutral-500 select-none">
                      Đang xử lý
                    </div>
                    <div className="py-small px-small font-regular relative flex min-w-[125px] shrink-0 cursor-pointer items-center justify-center text-base text-neutral-500 select-none">
                      Đang vận chuyển
                    </div>
                    <div className="py-small px-small font-regular relative flex min-w-[125px] shrink-0 cursor-pointer items-center justify-center text-base text-neutral-500 select-none">
                      Đã nhận hàng
                    </div>
                    <div className="py-small px-small font-regular relative flex min-w-[125px] shrink-0 cursor-pointer items-center justify-center text-base text-neutral-500 select-none">
                      Đã huỷ
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="gap-medium bg-pure-white p-small tablet:p-0 tablet:pt-small flex w-full items-center">
              <span className="tablet:block text-medium hidden font-medium">
                Lịch sử mua hàng
              </span>
              <div className="cpsui:flex cpsui:gap-2x-small cpsui:group cpsui:flex-col tablet:w-auto tablet:max-w-[300px] w-full">
                <div className="cpsui:flex cpsui:flex-col cpsui:gap-2x-small cpsui:peer">
                  <div className="cpsui:p-1x-small cpsui:pl-medium cpsui:flex cpsui:items-center cpsui:gap-1x-small cpsui:min-w-0 cpsui:border cpsui:transition-colors cpsui:data-[disabled=true]:bg-neutral-100 cpsui:data-[disabled=true]:cursor-not-allowed cpsui:border-neutral-300 cpsui:focus-within:border-neutral-600 cpsui:data-[disabled=true]:border-neutral-200 cpsui:text-base cpsui:min-h-[48px] cpsui:rounded-base">
                    <input
                      placeholder="Từ ngày"
                      data-slot="input"
                      className="cpsui:w-full cpsui:h-full cpsui:bg-transparent cpsui:border-none cpsui:outline-none cpsui:shadow-none cpsui:ring-0 cpsui:focus:outline-none cpsui:focus:border-none cpsui:focus:ring-0 cpsui:focus-visible:outline-none cpsui:focus-visible:border-none cpsui:focus-visible:ring-0 cpsui:placeholder:text-neutral-300 cpsui:placeholder:select-none cpsui:disabled:opacity-80 cpsui:disabled:cursor-not-allowed cpsui:disabled:text-neutral-500 cpsui:disabled:placeholder:text-neutral-400 cpsui:overflow-hidden cpsui:text-ellipsis cpsui:whitespace-nowrap"
                      type="text"
                      value="01/12/2020"
                    />
                    <svg
                      stroke="currentColor"
                      fill="none"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="cpsui:shrink-0"
                      height={18}
                      width={18}
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M5 12l14 0"></path>
                      <path d="M13 18l6 -6"></path>
                      <path d="M13 6l6 6"></path>
                    </svg>
                    <input
                      placeholder="Đến ngày"
                      data-slot="input"
                      className="cpsui:w-full cpsui:h-full cpsui:bg-transparent cpsui:border-none cpsui:outline-none cpsui:shadow-none cpsui:ring-0 cpsui:focus:outline-none cpsui:focus:border-none cpsui:focus:ring-0 cpsui:focus-visible:outline-none cpsui:focus-visible:border-none cpsui:focus-visible:ring-0 cpsui:placeholder:text-neutral-300 cpsui:placeholder:select-none cpsui:disabled:opacity-80 cpsui:disabled:cursor-not-allowed cpsui:disabled:text-neutral-500 cpsui:disabled:placeholder:text-neutral-400 cpsui:overflow-hidden cpsui:text-ellipsis cpsui:whitespace-nowrap"
                      type="text"
                      value="30/05/2026"
                    />
                    <div className="cpsui:flex cpsui:items-center cpsui:justify-center cpsui:aspect-square">
                      <div
                        className="cpsui:flex cpsui:items-center cpsui:justify-center cpsui:select-none cpsui:cursor-pointer cpsui:rounded-base cpsui:hover:bg-neutral-100 cpsui:h-[30px] cpsui:w-[30px]"
                        aria-haspopup="dialog"
                        aria-expanded="false"
                        aria-controls="radix-«r2d»"
                        data-state="closed"
                        data-slot="popover-trigger"
                      >
                        <svg
                          stroke="currentColor"
                          fill="none"
                          strokeWidth={2}
                          viewBox="0 0 24 24"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="cpsui:text-neutral-600"
                          height={20}
                          width={20}
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M8 2v4"></path>
                          <path d="M16 2v4"></path>
                          <rect
                            width={18}
                            height={18}
                            x={3}
                            y={4}
                            rx={2}
                          ></rect>
                          <path d="M3 10h18"></path>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="px-small tablet:px-0 py-small tablet:py-medium gap-1x-small tablet:gap-medium flex w-full flex-col">
            <div className="w-full">
              <div className="gap-1x-small tablet:gap-medium flex w-full flex-col">
                <div className="gap-1x-small tablet:gap-small flex w-full flex-col">
                  <Link
                    className="bg-pure-white gap-1x-small px-1x-small py-2x-small tablet:px-medium tablet:py-1x-small rounded-base flex w-full cursor-pointer flex-col border border-neutral-200"
                    href="order/order-detail?order-id=00056S2503001570"
                  >
                    <div className="gap-2x-small flex w-full items-start justify-between">
                      <div className="tablet:flex-row gap-3x-small tablet:items-center text-small tablet:text-base font-regular flex flex-col flex-wrap text-neutral-500">
                        <span>
                          Đơn hàng:{" "}
                          <strong className="text-neutral-800">
                            #00056S2503001570
                          </strong>
                        </span>
                        <span className="mx-1x-small tablet:inline-block hidden h-[7px] w-[7px] rounded-full bg-neutral-200"></span>
                        <span>
                          Ngày đặt hàng:{" "}
                          <strong className="text-neutral-800">
                            21/03/2025
                          </strong>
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
                          Đơn hàng:{" "}
                          <strong className="text-neutral-800">
                            #00056S2502000262
                          </strong>
                        </span>
                        <span className="mx-1x-small tablet:inline-block hidden h-[7px] w-[7px] rounded-full bg-neutral-200"></span>
                        <span>
                          Ngày đặt hàng:{" "}
                          <strong className="text-neutral-800">
                            04/02/2025
                          </strong>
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
                            MÀN HÌNH MSI MP251 E2 25 120HZ
                            (FHD/IPS/120HZ/1MS/LOA)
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
          </div>
        </div>
      </div>
    </div>
  );
}
