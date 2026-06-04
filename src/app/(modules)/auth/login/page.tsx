"use client";
import Link from "next/link";
import Image from "next/image";
import "../auth.css";
import Input from "@/app/(modules)/auth/_components/Input";
import { useRouter, useSearchParams } from "next/navigation";
import { login } from "@/apis/client/auth";

const promotes = [
  <>
    <strong>Chiết khấu đến 5%</strong> cho các sản phẩm mua tại CellphoneS
  </>,
  <>
    <strong>Tặng voucher sinh nhật đến 500.000đ</strong> cho khách hàng thành
    viên
  </>,
  <>
    Trợ giá thu cũ lên đời<strong> đến 1 triệu</strong>
  </>,
  <>
    Thăng hạng nhận voucher<strong> đến 300.000đ</strong>
  </>,
  <>
    Đặc quyền S-Student/S-Teacher<strong>ưu đãi thêm đến 10%</strong>
  </>,
  <>
    S-Business:Chiết khấu đến 10% dành riêng cho khách hàng doanh nghiệp
    <strong></strong>
  </>,
];

const gift = (
  <svg
    stroke="currentColor"
    fill="currentColor"
    strokeWidth={0}
    viewBox="0 0 24 24"
    className="text-primary-500 text-2x-large flex-shrink-0"
    height="1em"
    width="1em"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M11 14v8h-4a3 3 0 0 1 -3 -3v-4a1 1 0 0 1 1 -1h6zm8 0a1 1 0 0 1 1 1v4a3 3 0 0 1 -3 3h-4v-8h6zm-2.5 -12a3.5 3.5 0 0 1 3.163 5h.337a2 2 0 0 1 2 2v1a2 2 0 0 1 -2 2h-7v-5h-2v5h-7a2 2 0 0 1 -2 -2v-1a2 2 0 0 1 2 -2h.337a3.486 3.486 0 0 1 -.337 -1.5c0 -1.933 1.567 -3.5 3.483 -3.5c1.755 -.03 3.312 1.092 4.381 2.934l.136 .243c1.033 -1.914 2.56 -3.114 4.291 -3.175l.209 -.002zm-9 2a1.5 1.5 0 0 0 0 3h3.143c-.741 -1.905 -1.949 -3.02 -3.143 -3zm8.983 0c-1.18 -.02 -2.385 1.096 -3.126 3h3.143a1.5 1.5 0 1 0 -.017 -3z"></path>
  </svg>
);
export default function LogIn() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("pre_url") || "/";
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    try {
      const response = await login(
        formData.get("email") as string,
        formData.get("password") as string,
      );
      router.push(redirectTo);
      router.refresh();
    } catch (error) {
      alert("Đăng nhập thất bại!");
    }
  };

  return (
    <div className="flex w-full items-stretch justify-center">
      <div className="px-1x-small py-large tablet:px-large tablet:py-4x-large flex min-h-screen flex-5 items-center justify-center bg-neutral-50">
        <div className="w-full max-w-[840px]">
          <div className="gap-large tablet:gap-3x-large relative flex w-full flex-col items-center justify-center">
            <div className="gap-small tablet:gap-medium flex w-full flex-col items-center justify-center">
              <div className="gap-medium flex items-center">
                <Link
                  className="bg-primary-500 px-medium py-1x-small flex select-none"
                  href="https://cellphones.com.vn"
                >
                  <Image
                    alt="CellphoneS"
                    title="CellphoneS"
                    loading="lazy"
                    width={156}
                    height={26}
                    decoding="async"
                    data-nimg="1"
                    className="object-contain"
                    style={{ color: "transparent" }}
                    src="https://cdn-static.smember.com.vn/_next/static/media/cellphones-long-icon.6a80e2a6.svg"
                  />
                </Link>
                <Link
                  className="bg-primary-500 px-medium py-1x-small flex select-none"
                  href="https://dienthoaivui.com.vn"
                >
                  <Image
                    alt="Điện thoại vui"
                    title="Điện thoại vui"
                    loading="lazy"
                    width={137}
                    height={26}
                    decoding="async"
                    data-nimg="1"
                    className="object-contain"
                    style={{ color: "transparent" }}
                    src="https://cdn-static.smember.com.vn/_next/static/media/dtv-long-icon.40a11e1d.svg"
                  />
                </Link>
              </div>
              <div className="tablet:text-1x-large laptop:text-2x-large flex flex-col items-center justify-center text-base font-medium">
                <span className="text-center">
                  Nhập hội khách hàng thành viên
                  <span className="text-primary-500 text-1x-large tablet:text-3x-large laptop:text-4x-large align-middle font-bold">
                    SMEMBER
                  </span>
                </span>
                <span className="text-center">
                  Để không bỏ lỡ các ưu đãi hấp dẫn
                </span>
              </div>
            </div>
            <div className="tablet:max-w-[600px] w-full max-w-[400px]">
              <div className="relative h-fit min-h-[140px] w-full min-w-[140px]">
                <div className="border-primary-500 pointer-events-none absolute top-[-3px] left-[-3px] z-1 h-[70px] w-[70px] rounded-tl-[25px] border-t-[6px] border-l-[6px] bg-transparent select-none">
                  <div className="bg-primary-500 absolute bottom-[-3px] left-[-6px] h-[6px] w-[6px] rounded-full"></div>
                  <div className="bg-primary-500 absolute top-[-6px] right-[-3px] h-[6px] w-[6px] rounded-full"></div>
                </div>
                <div className="border-primary-500 pointer-events-none absolute top-[-3px] right-[-3px] z-1 h-[70px] w-[70px] rounded-tr-[25px] border-t-[6px] border-r-[6px] bg-transparent select-none">
                  <div className="bg-primary-500 absolute top-[-6px] left-[-3px] h-[6px] w-[6px] rounded-full"></div>
                  <div className="bg-primary-500 absolute right-[-6px] bottom-[-3px] h-[6px] w-[6px] rounded-full"></div>
                </div>
                <div className="border-primary-500 pointer-events-none absolute bottom-[-3px] left-[-3px] z-1 h-[70px] w-[70px] rounded-bl-[25px] border-b-[6px] border-l-[6px] bg-transparent select-none">
                  <div className="bg-primary-500 absolute top-[-3px] left-[-6px] h-[6px] w-[6px] rounded-full"></div>
                  <div className="bg-primary-500 absolute right-[-3px] bottom-[-6px] h-[6px] w-[6px] rounded-full"></div>
                </div>
                <div className="border-primary-500 pointer-events-none absolute right-[-3px] bottom-[-3px] z-1 h-[70px] w-[70px] rounded-br-[25px] border-r-[6px] border-b-[6px] bg-transparent select-none">
                  <div className="bg-primary-500 absolute bottom-[-6px] left-[-3px] h-[6px] w-[6px] rounded-full"></div>
                  <div className="bg-primary-500 absolute top-[-3px] right-[-6px] h-[6px] w-[6px] rounded-full"></div>
                </div>
                <div
                  className="text-small tablet:text-base p-medium tablet:p-3x-large relative h-full min-h-[200px] w-full overflow-hidden rounded-[25px]"
                  style={{ background: "linear-gradient(" }}
                >
                  <Image
                    alt="Pattern"
                    title="Pattern"
                    loading="lazy"
                    width={400}
                    height={270}
                    decoding="async"
                    data-nimg="1"
                    className="pointer-events-none absolute top-0 right-0 z-[0] max-h-[270px] w-[70%] max-w-[400px] object-contain select-none"
                    style={{ color: "transparent" }}
                    src="https://cdn-static.smember.com.vn/_next/static/media/promotion-smember.088823eb.png"
                  />
                  <div className="gap-1x-small tablet:gap-small relative flex w-full flex-col">
                    {promotes.map((promote, index) => (
                      <div
                        key={index}
                        className="gap-1x-small flex w-full items-center"
                      >
                        {gift}
                        {promote}
                      </div>
                    ))}
                  </div>
                  <Link
                    className="cpsui:flex cpsui:items-center cpsui:justify-center cpsui:gap-2x-small cpsui:cursor-pointer cpsui:disabled:cursor-not-allowed cpsui:border cpsui:border-[1px] cpsui:text-base cpsui:px-medium cpsui:py-1x-small cpsui:min-h-[40px] cpsui:rounded-base cpsui:border-pure-white cpsui:text-primary-500 cpsui:bg-pure-white cpsui:hover:border-neutral-50 cpsui:hover:bg-neutral-50 cpsui:disabled:border-pure-white cpsui:disabled:text-black-300 cpsui:disabled:bg-pure-white gap-2x-small text-small tablet:text-base flex w-full items-center border-transparent bg-transparent pb-0 hover:border-transparent hover:bg-transparent hover:underline"
                    data-slot="button"
                    href="https://cellphones.com.vn/uu-dai-smember"
                  >
                    <span className="text-primary-500 font-medium">
                      Xem chi tiết chính sách ưu đãi Smember
                    </span>
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth={0}
                      viewBox="0 0 512 512"
                      height={16}
                      width={16}
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M294.1 256L167 129c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.3 34 0L345 239c9.1 9.1 9.3 23.7.7 33.1L201.1 417c-4.7 4.7-10.9 7-17 7s-12.3-2.3-17-7c-9.4-9.4-9.4-24.6 0-33.9l127-127.1z"></path>
                    </svg>
                  </Link>
                </div>
              </div>
              <Image
                alt="Ant Promotion Smember"
                title="Ant Promotion Smember"
                loading="eager"
                width={660}
                height={476}
                decoding="async"
                data-nimg="1"
                className="tablet:mt-[-50px] pointer-events-none relative z-1 mx-auto mt-[-40px] w-full max-w-[500px] object-contain select-none"
                style={{ color: "transparent" }}
                src="https://cdn-static.smember.com.vn/_next/static/media/smember-promotion-ant.a7833c47.png"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="tablet:flex px-large py-4x-large hidden min-h-screen flex-4 justify-center">
        <div className="flex w-full justify-center">
          <div className="flex h-full w-full max-w-[440px] flex-col items-center pt-[30px]">
            <div className="gap-medium tablet:gap-2x-large flex w-full flex-col items-center justify-between">
              <div className="gap-medium tablet:gap-2x-large flex w-full flex-col">
                <h1 className="tablet:block text-3x-large laptop:text-4x-large text-primary-500 hidden text-center font-bold">
                  Đăng nhập
                </h1>
                <form
                  className="gap-medium tablet:gap-1x-large flex w-full flex-col"
                  onSubmit={handleSubmit}
                >
                  <Input name="email" label="Email" />
                  <Input name="password" label="Mật khẩu" />
                  <div className="w-full">
                    <button
                      data-slot="button"
                      className="cpsui:flex cpsui:items-center cpsui:justify-center cpsui:gap-2x-small cpsui:cursor-pointer cpsui:disabled:cursor-not-allowed cpsui:border cpsui:border-[1px] cpsui:text-medium cpsui:px-medium cpsui:py-1x-small cpsui:min-h-[48px] cpsui:rounded-base cpsui:border-primary-500 cpsui:bg-primary-500 cpsui:text-pure-white cpsui:hover:border-primary-700 cpsui:hover:bg-primary-700 cpsui:disabled:text-black-300 cpsui:disabled:bg-neutral-200 cpsui:disabled:border-neutral-200 w-full font-medium"
                      type="submit"
                    >
                      Đăng nhập
                    </button>
                    <Link
                      data-slot="button"
                      className="cpsui:flex cpsui:items-center cpsui:justify-center cpsui:gap-2x-small cpsui:cursor-pointer cpsui:disabled:cursor-not-allowed cpsui:border cpsui:border-[1px] cpsui:text-medium cpsui:px-medium cpsui:py-1x-small cpsui:min-h-[48px] cpsui:rounded-base cpsui:border-pure-white cpsui:text-info-500 cpsui:bg-pure-white cpsui:hover:border-neutral-50 cpsui:hover:bg-neutral-50 cpsui:disabled:border-pure-white cpsui:disabled:text-black-300 cpsui:disabled:bg-pure-white w-full font-medium hover:border-transparent hover:bg-transparent hover:underline"
                      type="button"
                      href="/restore-password"
                    >
                      Quên mật khẩu?
                    </Link>
                  </div>
                </form>
                <div className="gap-medium tablet:gap-1x-large flex w-full items-center justify-between">
                  <div className="h-[1px] flex-1 bg-neutral-200"></div>
                  <div className="text-regular tablet:text-medium flex-shrink-0 text-center text-base text-neutral-500">
                    Hoặc đăng nhập bằng
                  </div>
                  <div className="h-[1px] flex-1 bg-neutral-200"></div>
                </div>
                <div className="gap-medium tablet:gap-large tablet:justify-between flex w-full items-center justify-center">
                  <a
                    className="rounded-base tablet:flex-1 tablet:min-w-[120px] tablet:w-auto inline-flex h-[60px] w-[60px] cursor-pointer items-center justify-center gap-2 font-medium text-neutral-900 transition-all duration-300 active:scale-95"
                    style={{
                      boxShadow:
                        "rgba(0, 0, 0, 0.06) 0px 0px 24px -4px, rgba(0, 0, 0, 0.06) 0px 1px 4px 0px",
                    }}
                    href={`${process.env.NEXT_PUBLIC_API_URL}/auth/google?pre_url=${redirectTo}`}
                  >
                    <Image
                      src="https://cdn-static.smember.com.vn/_next/static/media/logo-google.b6f9570f.svg"
                      alt="Google"
                      title="Google"
                      width={25}
                      height={24}
                      className="object-contain"
                      priority={false}
                    />
                    <span className="tablet:block hidden">Google</span>
                  </a>
                  <button
                    type="button"
                    className="rounded-base tablet:flex-1 tablet:min-w-[120px] tablet:w-auto inline-flex h-[60px] w-[60px] cursor-pointer items-center justify-center gap-2 font-medium text-neutral-900 transition-all duration-300 active:scale-95"
                    style={{
                      boxShadow:
                        "rgba(0, 0, 0, 0.06) 0px 0px 24px -4px, rgba(0, 0, 0, 0.06) 0px 1px 4px 0px",
                    }}
                  >
                    <Image
                      alt="Zalo"
                      title="Zalo"
                      width={25}
                      height={24}
                      className="object-contain"
                      src="https://cdn-static.smember.com.vn/_next/static/media/logo-zalo.120d889f.svg"
                    />
                    <span className="tablet:block hidden">Zalo</span>
                  </button>
                </div>
              </div>
              <div className="mt-[30px] flex w-full items-center justify-center">
                <span className="text-medium flex-shrink-0 text-neutral-500">
                  Bạn chưa có tài khoản?
                </span>
                <Link
                  data-slot="button"
                  className="cpsui:flex cpsui:items-center cpsui:justify-center cpsui:gap-2x-small cpsui:cursor-pointer cpsui:disabled:cursor-not-allowed cpsui:border cpsui:border-[1px] cpsui:text-medium cpsui:px-medium cpsui:py-1x-small cpsui:min-h-[48px] cpsui:rounded-base cpsui:border-pure-white cpsui:text-primary-500 cpsui:bg-pure-white cpsui:hover:border-neutral-50 cpsui:hover:bg-neutral-50 cpsui:disabled:border-pure-white cpsui:disabled:text-black-300 cpsui:disabled:bg-pure-white px-1x-small border-transparent bg-transparent font-medium hover:border-transparent hover:bg-transparent hover:underline"
                  type="button"
                  href={`/auth/register?pre_url=${redirectTo}`}
                >
                  Đăng ký ngay
                </Link>
              </div>
              <div className="text-medium flex w-full items-center justify-center text-center text-neutral-500">
                <span>
                  Mua sắm, sửa chữa tại <br />
                  <Link
                    className="text-primary-500 font-medium hover:underline"
                    href="https://cellphones.com.vn"
                  >
                    cellphones.com.vn
                  </Link>
                  <Link
                    className="text-primary-500 font-medium hover:underline"
                    href="https://dienthoaivui.com.vn"
                  >
                    dienthoaivui.com.vn
                  </Link>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
