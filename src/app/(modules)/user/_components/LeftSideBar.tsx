import Image from "next/image";
import Link from "next/link";
const tabs = [
  {
    group: "order",
    items: [
      {
        label: "Tổng quan",
        href: "general",
        icon: (
          <svg
            stroke="currentColor"
            fill="none"
            stroke-width="2"
            viewBox="0 0 24 24"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="shrink-0"
            height="24"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M19 8.71l-5.333 -4.148a2.666 2.666 0 0 0 -3.274 0l-5.334 4.148a2.665 2.665 0 0 0 -1.029 2.105v7.2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-7.2c0 -.823 -.38 -1.6 -1.03 -2.105"></path>
            <path d="M16 15c-2.21 1.333 -5.792 1.333 -8 0"></path>
          </svg>
        ),
      },
      {
        label: "Lịch sử mua hàng",
        href: "order",
        icon: (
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
            <path d="M15 21h-9a3 3 0 0 1 -3 -3v-1h10v2a2 2 0 0 0 4 0v-14a2 2 0 1 1 2 2h-2m2 -4h-11a3 3 0 0 0 -3 3v11"></path>
            <path d="M9 7l4 0"></path>
            <path d="M9 11l4 0"></path>
          </svg>
        ),
      },
    ],
  },
  {
    group: "account",
    items: [
      {
        label: "Thông tin tài khoản",
        href: "account",
        icon: (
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
            <path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z"></path>
            <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"></path>
          </svg>
        ),
      },
    ],
  },
];

export default function LeftSideBar({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}) {
  return (
    <div className="tablet:block laptop:w-[340px] mr-small sticky top-[32px] left-0 hidden min-h-[calc(100vh-280px)] w-[280px] shrink-0">
      <div className="bg-pure-white rounded-1x-large h-full w-full">
        <div className="flex h-full w-full flex-col justify-between">
          <div className="py-medium flex w-full flex-col">
            {tabs.map((groupItem) => {
              return (
                <>
                  {" "}
                  {groupItem.items.map((item, index) => {
                    <button
                      key={index}
                      className={`laptop:text-medium group hover:bg-primary-50 hover:text-primary-500 relative items-center text-base ${activeTab === item.href && "bg-primary-50 text-primary-500 after:bg-primary-500 after:absolute after:right-0 after:bottom-0 after:left-0 after:h-full after:w-[4px] after:rounded-r-full"}`}
                      onClick={() => setActiveTab(item.href)}
                    >
                      <div className="group-hover:bg-primary-500 absolute top-0 left-0 h-full w-[4px] shrink-0 rounded-r-full bg-transparent"></div>
                      <div className="px-1x-large py-medium gap-1x-small flex w-full items-center">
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
                          <path d="M15 21h-9a3 3 0 0 1 -3 -3v-1h10v2a2 2 0 0 0 4 0v-14a2 2 0 1 1 2 2h-2m2 -4h-11a3 3 0 0 0 -3 3v11"></path>
                          <path d="M9 7l4 0"></path>
                          <path d="M9 11l4 0"></path>
                        </svg>
                        <span className="font-medium">{item.label}</span>
                      </div>
                    </button>;
                  })}
                  <div className="px-medium w-full">
                    <div className="h-[1px] w-full bg-neutral-200"></div>
                  </div>
                </>
              );
            })}
            <button className="text-medium group hover:bg-primary-50 hover:text-primary-500 relative cursor-pointer items-center">
              <div className="group-hover:bg-primary-500 absolute top-0 left-0 h-full w-[4px] shrink-0 rounded-tr-full rounded-br-full bg-transparent"></div>
              <div className="px-1x-large py-medium gap-1x-small flex w-full items-center">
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
                  <path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2"></path>
                  <path d="M9 12h12l-3 -3"></path>
                  <path d="M18 15l3 -3"></path>
                </svg>
                <span className="font-medium">Đăng xuất</span>
              </div>
            </button>
          </div>
          <div className="relative flex w-full flex-1 items-end justify-end">
            <div className="px-1x-large py-medium sticky bottom-0 left-0 w-full">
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
    </div>
  );
}
