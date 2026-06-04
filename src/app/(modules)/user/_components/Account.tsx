import Image from "next/image";
import Link from "next/link";
export default function Account() {
  return (
    <div className="min-w-0 flex-auto">
      <div className="w-full">
        <div className="tablet:hidden bg-pure-white relative flex h-[50px] w-full items-center justify-center">
          <Link
            className="p-1x-small absolute top-1/2 left-0 -translate-y-1/2"
            href="/account"
          >
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth={2}
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              height={24}
              width={24}
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M15 6l-6 6l6 6"></path>
            </svg>
          </Link>
          <div className="gap-2x-small flex items-center">
            <span className="text-medium font-bold">Tài khoản</span>
          </div>
        </div>
        <div className="p-1x-small tablet:p-0 flex w-full flex-col">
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
                Vui lòng cập nhật giới tính để có trải nghiệm tốt hơn.
              </span>
              <div className="shrink-0">
                <button
                  data-slot="button"
                  className="cpsui:flex cpsui:items-center cpsui:justify-center cpsui:gap-2x-small cpsui:cursor-pointer cpsui:disabled:cursor-not-allowed cpsui:border cpsui:border-[1px] cpsui:text-base cpsui:px-medium cpsui:py-1x-small cpsui:min-h-[40px] cpsui:rounded-base cpsui:border-pure-white cpsui:text-info-500 cpsui:bg-pure-white cpsui:hover:border-neutral-50 cpsui:hover:bg-neutral-50 cpsui:disabled:border-pure-white cpsui:disabled:text-black-300 cpsui:disabled:bg-pure-white border-none bg-transparent font-medium hover:bg-transparent"
                >
                  Cập nhật
                </button>
              </div>
            </div>
          </div>
          <div className="p-small tablet:p-medium bg-pure-white rounded-1x-large mb-1x-small tablet:mb-small">
            <div className="flex w-full items-center justify-between">
              <div className="text-medium font-bold">Thông tin cá nhân</div>
              <div className="gap-2x-small text-primary-500 flex shrink-0 cursor-pointer items-center justify-center select-none">
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                  height={18}
                  width={18}
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1"></path>
                  <path d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z"></path>
                  <path d="M16 5l3 3"></path>
                </svg>
                <span>Cập nhật</span>
              </div>
            </div>
            <div className="mt-1x-small tablet:mt-small w-full">
              <div className="laptop:grid-cols-2 laptop:gap-4x-large grid w-full grid-cols-1">
                <div className="w-full">
                  <div className="py-medium gap-1x-large flex w-full items-center justify-between border-b border-b-neutral-200">
                    <div className="font-regular text-base text-neutral-500">
                      Họ và tên:
                    </div>
                    <div className="text-right text-base font-medium text-neutral-800">
                      Tran Van Toan
                    </div>
                  </div>
                  <div className="py-medium gap-1x-large flex w-full items-center justify-between border-b border-b-neutral-200">
                    <div className="font-regular text-base text-neutral-500">
                      Giới tính:
                    </div>
                    <div className="text-right text-base font-medium text-neutral-800">
                      -
                    </div>
                  </div>
                  <div className="py-medium gap-1x-large laptop:border-b-0 flex w-full items-center justify-between border-b border-b-neutral-200">
                    <div className="font-regular text-base text-neutral-500">
                      Ngày sinh:
                    </div>
                    <div className="text-right text-base font-medium text-neutral-800">
                      28/07/2004
                    </div>
                  </div>
                </div>
                <div className="w-full">
                  <div className="py-medium gap-1x-large flex w-full items-center justify-between border-b border-b-neutral-200">
                    <div className="font-regular text-base text-neutral-500">
                      Số điện thoại:
                    </div>
                    <div className="text-right text-base font-medium text-neutral-800">
                      0792106261
                    </div>
                  </div>
                  <div className="py-medium gap-1x-large flex w-full items-center justify-between border-b border-b-neutral-200">
                    <div className="font-regular text-base text-neutral-500">
                      Email:
                    </div>
                    <div className="text-right text-base font-medium text-neutral-800">
                      kiiriitoo129@gmail.com
                    </div>
                  </div>
                  <div className="py-medium gap-1x-large flex w-full items-center justify-between">
                    <div className="font-regular text-base text-neutral-500">
                      Địa chỉ mặc định:
                    </div>
                    <div className="text-right text-base font-medium text-neutral-800">
                      -
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="p-small tablet:p-medium bg-pure-white rounded-1x-large">
            <div className="flex w-full items-center justify-between">
              <div className="text-medium font-bold">Sổ địa chỉ</div>
              <div className="gap-2x-small text-primary-500 flex shrink-0 cursor-pointer items-center justify-center select-none">
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                  height={18}
                  width={18}
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 5l0 14"></path>
                  <path d="M5 12l14 0"></path>
                </svg>
                <span>Thêm địa chỉ</span>
              </div>
            </div>
            <div className="mt-1x-small tablet:mt-small w-full">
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
                  src="https://cdn-static.smember.com.vn/_next/static/media/empty.f8088c4d.png"
                  style={{ color: "transparent" }}
                />
                <div className="tablet:flex-row tablet:items-center text-small font-regular tablet:text-center flex flex-col flex-wrap justify-center text-center text-neutral-400">
                  <span className="mr-1x-small">
                    Bạn chưa có địa chỉ nào được tạo
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-small laptop:grid-cols-2 gap-small grid w-full grid-cols-1">
            <div className="p-small tablet:p-medium bg-pure-white rounded-1x-large">
              <div className="flex w-full items-center justify-between">
                <div className="text-medium font-bold">Mật khẩu</div>
                <button className="gap-2x-small text-primary-500 flex shrink-0 cursor-pointer items-center justify-center select-none">
                  <svg
                    stroke="currentColor"
                    fill="none"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0"
                    height={18}
                    width={18}
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1"></path>
                    <path d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z"></path>
                    <path d="M16 5l3 3"></path>
                  </svg>
                  <span>Thay đổi mật khẩu</span>
                </button>
              </div>
              <div className="mt-1x-small tablet:mt-small w-full">
                <div className="py-medium gap-1x-large flex w-full items-center justify-between">
                  <div className="font-regular text-base text-neutral-500">
                    Cập nhật lần cuối lúc:
                  </div>
                  <div className="text-right text-base font-medium text-neutral-800">
                    04/02/2025 09:54
                  </div>
                </div>
              </div>
            </div>
            <div className="p-small tablet:p-medium bg-pure-white rounded-1x-large w-full">
              <div className="flex w-full items-center justify-between">
                <div className="text-medium font-bold">Tài khoản liên kết</div>
              </div>
              <div className="mt-1x-small tablet:mt-small w-full">
                <div className="py-1x-small flex w-full items-center justify-between border-b border-b-neutral-200">
                  <div className="gap-2x-small py-1x-small flex items-center font-medium text-neutral-900">
                    <Image
                      alt="Google"
                      title="Google"
                      loading="lazy"
                      width={25}
                      height={24}
                      decoding="async"
                      data-nimg="1"
                      className="object-contain"
                      src="https://cdn-static.smember.com.vn/_next/static/media/logo-google.b6f9570f.svg"
                      style={{ color: "transparent" }}
                    />
                    <span>Google</span>
                    <div className="px-2x-small py-3x-small rounded-small text-small tablet:text-base shrink-0 bg-green-100 font-medium text-green-900">
                      Đã liên kết
                    </div>
                  </div>
                  <div className="gap-2x-small text-small hover:text-primary-500 flex cursor-pointer items-center justify-end font-medium text-neutral-900 select-none">
                    <svg
                      stroke="currentColor"
                      fill="none"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="shrink-0"
                      height={18}
                      width={18}
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M9 15l6 -6"></path>
                      <path d="M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464"></path>
                      <path d="M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463"></path>
                    </svg>
                    <span>Hủy liên kết</span>
                  </div>
                </div>
                <div className="py-1x-small flex w-full items-center justify-between">
                  <div className="gap-2x-small py-1x-small flex items-center font-medium text-neutral-900">
                    <Image
                      alt="Zalo"
                      title="Zalo"
                      loading="lazy"
                      width={21}
                      height={20}
                      decoding="async"
                      data-nimg="1"
                      className="object-contain"
                      src="https://cdn-static.smember.com.vn/_next/static/media/logo-zalo.120d889f.svg"
                      style={{ color: "transparent" }}
                    />
                    <span>Zalo</span>
                  </div>
                  <div className="gap-2x-small text-small hover:text-primary-500 text-primary-500 flex cursor-pointer items-center justify-end font-medium select-none">
                    <svg
                      stroke="currentColor"
                      fill="none"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="shrink-0"
                      height={18}
                      width={18}
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M9 15l6 -6"></path>
                      <path d="M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464"></path>
                      <path d="M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463"></path>
                    </svg>
                    <span>Liên kết</span>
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
