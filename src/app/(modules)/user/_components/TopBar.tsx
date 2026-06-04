import Image from "next/image";
import Link from "next/link";

export default function TopBar() {
  return (
    <div className="px-1x-small tablet:px-0 w-full">
      <div className="bg-pure-white px-small py-small tablet:px-1x-large tablet:py-medium rounded-1x-large mb-small w-full">
        <div className="gap-y-small tablet:flex gap-1x-small tablet:gap-2x-large desktop:gap-3x-large grid w-full grid-cols-4 justify-start">
          <Link
            className="tablet:flex-row gap-1x-small relative flex flex-col items-center"
            href="/promotion"
          >
            <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-neutral-50">
              <Image
                alt="Hạng thành viên"
                title="Hạng thành viên"
                loading="lazy"
                width={24}
                height={24}
                decoding="async"
                data-nimg="1"
                className="h-[24px] w-[24px] object-contain"
                style={{ color: "transparent" }}
                src="https://cdn-static.smember.com.vn/_next/static/media/rank-icon.d0f44c06.svg"
              />
            </div>
            <div className="text-1x-small tablet:text-base tablet:text-left text-center font-medium">
              Hạng thành viên
            </div>
          </Link>
          <Link
            className="tablet:flex-row gap-1x-small relative flex flex-col items-center"
            href="/promotion"
          >
            <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-neutral-50">
              <Image
                alt="Mã giảm giá"
                title="Mã giảm giá"
                loading="lazy"
                width={24}
                height={24}
                decoding="async"
                data-nimg="1"
                className="h-[24px] w-[24px] object-contain"
                style={{ color: "transparent" }}
                src="https://cdn-static.smember.com.vn/_next/static/media/promotion-icon.99af272d.svg"
              />
            </div>
            <div className="text-1x-small tablet:text-base tablet:text-left text-center font-medium">
              Mã giảm giá
            </div>
          </Link>
          <Link
            className="tablet:flex-row gap-1x-small relative flex flex-col items-center"
            href="/order"
          >
            <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-neutral-50">
              <Image
                alt="Lịch sử mua hàng"
                title="Lịch sử mua hàng"
                loading="lazy"
                width={24}
                height={24}
                decoding="async"
                data-nimg="1"
                className="h-[24px] w-[24px] object-contain"
                style={{ color: "transparent" }}
                src="https://cdn-static.smember.com.vn/_next/static/media/history-icon.2ebe1813.svg"
              />
            </div>
            <div className="text-1x-small tablet:text-base tablet:text-left text-center font-medium">
              Lịch sử mua hàng
            </div>
          </Link>
          <Link
            className="tablet:flex-row gap-1x-small relative flex flex-col items-center"
            href="/user-info"
          >
            <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-neutral-50">
              <Image
                alt="Sổ địa chỉ"
                title="Sổ địa chỉ"
                loading="lazy"
                width={24}
                height={24}
                decoding="async"
                data-nimg="1"
                className="h-[24px] w-[24px] object-contain"
                style={{ color: "transparent" }}
                src="https://cdn-static.smember.com.vn/_next/static/media/address-icon.169a4d95.svg"
              />
            </div>
            <div className="text-1x-small tablet:text-base tablet:text-left text-center font-medium">
              Sổ địa chỉ
            </div>
          </Link>
          <Link
            className="tablet:flex-row gap-1x-small relative flex flex-col items-center"
            href="/promotion/s-edu"
          >
            <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-neutral-50">
              <Image
                alt="S-Student &amp; S-Teacher"
                title="S-Student &amp; S-Teacher"
                loading="lazy"
                width={24}
                height={24}
                decoding="async"
                data-nimg="1"
                className="h-[24px] w-[24px] object-contain"
                style={{ color: "transparent" }}
                src="https://cdn-static.smember.com.vn/_next/static/media/edu-icon.76bd96ea.svg"
              />
            </div>
            <div className="text-1x-small tablet:text-base tablet:text-left text-center font-medium">
              S-Student &amp; S-Teacher
            </div>
          </Link>
          <Link
            className="tablet:flex-row gap-1x-small relative flex flex-col items-center"
            href="/user-info"
          >
            <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-neutral-50">
              <Image
                alt="Liên kết tài khoản"
                title="Liên kết tài khoản"
                loading="lazy"
                width={24}
                height={24}
                decoding="async"
                data-nimg="1"
                className="h-[24px] w-[24px] object-contain"
                style={{ color: "transparent" }}
                src="https://cdn-static.smember.com.vn/_next/static/media/link-icon.1de266bc.svg"
              />
            </div>
            <div className="text-1x-small tablet:text-base tablet:text-left text-center font-medium">
              Liên kết tài khoản
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
