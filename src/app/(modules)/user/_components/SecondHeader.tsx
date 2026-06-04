import { CartType, UserType } from "@/types/cart";
import Image from "next/image";
import Link from "next/link";
export default function SecondHeader({
  user,
  order,
}: {
  user: UserType;
  order: OrderType[];
}) {
  return (
    <div className="px-1x-small tablet:px-0 w-full">
      <div className="bg-pure-white px-small py-small tablet:px-1x-large tablet:py-medium rounded-1x-large mb-small tablet:flex-row tablet:items-center gap-small tablet:gap-medium flex w-full flex-col justify-between">
        <div className="gap-1x-small laptop:gap-small desktop:gap-medium flex items-center">
          <div className="tablet:w-[72px] bg-gradient-peach flex aspect-square w-[65px] items-center justify-center rounded-full">
            <Image
              alt="avatar"
              title="avatar"
              loading="lazy"
              width={44}
              height={44}
              decoding="async"
              data-nimg="1"
              className="h-[44px] w-[44px] object-contain"
              style={{ color: "transparent" }}
              src="https://cdn-static.smember.com.vn/_next/static/media/avata-ant.b574f3e9.svg"
            />
          </div>
          <div className="gap-3x-small tablet:gap-2x-small flex flex-col">
            <div className="text-medium tablet:text-base laptop:text-medium font-bold">
              {user.full_name}
            </div>
            <div className="text-small font-regular gap-1x-small flex items-center text-neutral-500">
              0123456789
              <svg
                stroke="currentColor"
                fill="none"
                strokeWidth={2}
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="cursor-pointer"
                height={18}
                width={18}
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828"></path>
                <path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87"></path>
                <path d="M3 3l18 18"></path>
              </svg>
            </div>
            <div className="gap-2x-small flex">
              <div className="text-small px-1x-small py-3x-small bg-snull text-pure-black shrink-0 rounded-full font-bold select-none">
                S-NULL
              </div>
              <div className="text-small px-1x-small py-3x-small bg-sstudent text-pure-white shrink-0 rounded-full font-bold select-none">
                S-Student
              </div>
            </div>
            <div
              style={{
                background: "linear-gradient(90deg, #f7f7f8 0%, #fff 100.69%)",
              }}
              className="gap-2x-small text-1x-small tablet:text-small font-regular p-2x-small rounded-1x-small flex items-center"
            >
              <svg
                stroke="currentColor"
                fill="none"
                strokeWidth={2}
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
                height={14}
                width={14}
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path>
                <path d="M12 12h3.5"></path>
                <path d="M12 7v5"></path>
              </svg>
              Cập nhật lại sau 01/01/2027
            </div>
          </div>
        </div>
        <div className="gap-1x-small laptop:gap-medium tablet:flex-1 tablet:max-w-[600px] flex max-w-[400px] flex-col">
          <div className="gap-2x-small tablet:gap-medium flex justify-between">
            <div className="gap-2x-small tablet:gap-1x-small laptop:gap-small desktop:gap-medium flex items-center">
              <div className="tablet:block bg-primary-500 hidden h-full w-[3px] shrink-0 rounded-full"></div>
              <div className="laptop:w-[48px] laptop:h-[48px] bg-gradient-peach flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full">
                <Image
                  alt="icon-cart"
                  title="icon-cart"
                  loading="lazy"
                  width={28}
                  height={26}
                  decoding="async"
                  data-nimg="1"
                  className="laptop:w-[26px] laptop:h-[28px] h-[19px] w-[20px] object-contain"
                  style={{ color: "transparent" }}
                  src="https://cdn-static.smember.com.vn/_next/static/media/cart-icon.3e4e1d83.svg"
                />
              </div>
              <div>
                <div className="text-large tablet:text-1x-large laptop:text-2x-large font-bold">
                  {}
                </div>
                <div className="text-1x-small tablet:text-small laptop:text-base font-regular line-clamp-2 text-ellipsis text-neutral-500">
                  Tổng số đơn hàng
                  <span className="tablet:inline hidden">đã mua</span>
                </div>
              </div>
            </div>
            <div className="gap-2x-small tablet:gap-1x-small laptop:gap-small desktop:gap-medium flex items-center">
              <div className="tablet:block bg-primary-500 hidden h-full w-[3px] shrink-0 rounded-full"></div>
              <div className="laptop:w-[48px] laptop:h-[48px] bg-gradient-peach flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full">
                <Image
                  alt="icon-cart"
                  title="icon-cart"
                  loading="lazy"
                  width={28}
                  height={28}
                  decoding="async"
                  data-nimg="1"
                  className="laptop:w-[28px] laptop:h-[28px] h-[19px] w-[20px] object-contain"
                  style={{ color: "transparent" }}
                  src="https://cdn-static.smember.com.vn/_next/static/media/money-icon.3e6b67af.svg"
                />
              </div>
              <div>
                <div className="text-large tablet:text-1x-large laptop:text-2x-large font-bold">
                  2.380.000đ
                </div>
                <div className="text-1x-small tablet:text-small laptop:text-base font-regular line-clamp-2 text-ellipsis text-neutral-500">
                  <span>
                    Tổng tiền tích lũy
                    <span className="tablet:w-[7px] tablet:h-[7px] inline-block h-[4px] w-[4px] rounded-full bg-neutral-100"></span>
                    Từ 01/01/2025
                  </span>
                </div>
                <div
                  style={{ background: "linear-gradient(" }}
                  className="tablet:block text-1x-small font-regular p-2x-small rounded-1x-small hidden"
                >
                  Cần chi tiêu thêm<strong>620.000</strong> để lên hạng{" "}
                  <strong>S-NEW</strong>
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              background: "linear-gradient(90deg, #f7f7f8 0%, #fff 100.69%)",
            }}
            className="tablet:hidden text-1x-small font-regular px-1x-small py-2x-small rounded-1x-small"
          >
            Cần chi tiêu thêm <strong>620.000đ</strong> để lên hạng
            <strong>S-NEW</strong>
          </div>
          <div
            style={{
              background: "linear-gradient(90deg, #f7f7f8 0%, #fff 100.69%)",
            }}
            className="rounded-1x-small p-2x-small tablet:flex gap-2x-small text-small font-regular hidden items-center"
          >
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth={2}
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-medium"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M15 21h-9a3 3 0 0 1 -3 -3v-1h10v2a2 2 0 0 0 4 0v-14a2 2 0 1 1 2 2h-2m2 -4h-11a3 3 0 0 0 -3 3v11"></path>
              <path d="M9 7l4 0"></path>
              <path d="M9 11l4 0"></path>
            </svg>
            Tổng tiền và số đơn hàng được tính chung từ CellphoneS và Điện Thoại
            Vui.
          </div>
        </div>
        <div className="">
          <div className="tablet:flex gap-1x-small hidden flex-col items-end justify-center">
            <span className="text-small laptop:text-base font-regular">
              Bạn đang ở kênh thành viên
            </span>
            <div className="tablet:flex gap-2x-small hidden items-center">
              <Link
                className="inline-block h-[56px] w-[56px]"
                href="https://cellphones.com.vn"
              >
                <Image
                  alt="icon-company"
                  title="icon-company"
                  loading="lazy"
                  width={56}
                  height={56}
                  decoding="async"
                  data-nimg="1"
                  className="rounded-base aspect-square h-[56px] w-[56px] object-contain"
                  style={{ color: "transparent" }}
                  src="https://cdn-static.smember.com.vn/_next/static/media/cellphones-icon.1b92082f.svg"
                />
              </Link>
              <div className="gap-2x-small flex max-w-[180px] flex-col">
                <div className="cpsui:flex cpsui:flex-col cpsui:gap-2x-small cpsui:peer w-[180px] !text-base">
                  <input type="hidden" value="cellphones" />
                  <div
                    aria-controls="radix-«R2dedblhlb»"
                    aria-expanded="false"
                    aria-haspopup="dialog"
                    data-slot="popover-trigger"
                    data-state="closed"
                    className="cpsui:flex cpsui:flex-col cpsui:gap-2x-small cpsui:peer cpsui:w-full"
                  >
                    <div className="cpsui:p-1x-small cpsui:cursor-text cpsui:flex cpsui:items-center cpsui:gap-1x-small cpsui:min-w-0 cpsui:border cpsui:transition-colors cpsui:data-[disabled=true]:bg-neutral-100 cpsui:data-[disabled=true]:cursor-not-allowed cpsui:border-neutral-300 cpsui:focus-within:border-neutral-600 cpsui:data-[disabled=true]:border-neutral-200 cpsui:text-small cpsui:min-h-[40px] cpsui:rounded-small cpsui:pl-medium py-2x-small !h-[32px] !min-h-[32px] !text-base">
                      <input
                        type="text"
                        data-slot="input"
                        className="cpsui:w-full cpsui:bg-transparent cpsui:border-none cpsui:outline-none cpsui:shadow-none cpsui:ring-0 cpsui:focus:outline-none cpsui:focus:border-none cpsui:focus:ring-0 cpsui:focus-visible:outline-none cpsui:focus-visible:border-none cpsui:focus-visible:ring-0 cpsui:placeholder:text-neutral-300 cpsui:placeholder:select-none cpsui:disabled:opacity-80 cpsui:disabled:cursor-not-allowed cpsui:disabled:text-neutral-500 cpsui:disabled:placeholder:text-neutral-400 cpsui:overflow-hidden cpsui:text-ellipsis cpsui:whitespace-nowrap"
                        value="CellphoneS"
                      />
                      <div className="cpsui:flex cpsui:items-center cpsui:justify-center cpsui:aspect-square">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth={0}
                          viewBox="0 0 512 512"
                          className="cpsui:text-large"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M256 294.1L383 167c9.4-9.4 24.6-9.4 33.9 0s9.3 24.6 0 34L273 345c-9.1 9.1-23.7 9.3-33.1.7L95 201.1c-4.7-4.7-7-10.9-7-17s2.3-12.3 7-17c9.4-9.4 24.6-9.4 33.9 0l127.1 127z"></path>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <Link
                  className="pl-medium pr-1x-small py-3x-small text-small text-primary-500 rounded-small gap-2x-small flex w-full items-center bg-neutral-50 font-medium"
                  href="https://cellphones.com.vn"
                >
                  <span>cellphones.com.vn</span>
                  <svg
                    stroke="currentColor"
                    fill="none"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    height={12}
                    width={12}
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6"></path>
                    <path d="M11 13l9 -9"></path>
                    <path d="M15 4h5v5"></path>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
