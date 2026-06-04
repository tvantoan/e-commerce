import { Category } from "@/types/category";
import Image from "next/image";
import Link from "next/link";

export default function CategoriesDialog({
  categories,
}: {
  categories: Category[];
}) {
  return (
    <div id="menu-main" className="menu-container">
      <div className="menu-tree">
        <div className="label-menu-tree">
          <div className="label-item multiple">
            <div className="right-content">
              <i className="icons-cate"></i>{" "}
              <Link
                href="https://cellphones.com.vn/mobile.html"
                className="multiple-link"
              >
                <span>Điện thoại</span>
              </Link>{" "}
              <span>,&nbsp;</span>
              <Link
                href="https://cellphones.com.vn/tablet.html"
                className="multiple-link"
              >
                <span>Tablet</span>
              </Link>{" "}
              <span style={{ display: "none" }}>,&nbsp;</span>
            </div>{" "}
            <div className="icon-right">
              <svg
                height={15}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
              >
                <path d="M96 480c-8.188 0-16.38-3.125-22.62-9.375c-12.5-12.5-12.5-32.75 0-45.25L242.8 256L73.38 86.63c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l192 192c12.5 12.5 12.5 32.75 0 45.25l-192 192C112.4 476.9 104.2 480 96 480z"></path>
              </svg>
            </div>
          </div>
        </div>
        <div className="label-menu-tree">
          <Link
            href="https://cellphones.com.vn/laptop.html"
            target="_self"
            className="label-item"
          >
            <div className="right-content">
              <i className="icons-cate"></i>{" "}
              <span className="single-link">Laptop</span>
            </div>{" "}
            <div className="icon-right">
              <svg
                height={15}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
              >
                <path d="M96 480c-8.188 0-16.38-3.125-22.62-9.375c-12.5-12.5-12.5-32.75 0-45.25L242.8 256L73.38 86.63c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l192 192c12.5 12.5 12.5 32.75 0 45.25l-192 192C112.4 476.9 104.2 480 96 480z"></path>
              </svg>
            </div>
          </Link>
        </div>
        <div className="label-menu-tree">
          <div className="label-item multiple">
            <div className="right-content">
              <i className="icons-cate"></i>{" "}
              <Link
                href="https://cellphones.com.vn/thiet-bi-am-thanh.html"
                className="multiple-link"
              >
                <span>Âm thanh</span>
              </Link>{" "}
              <span>,&nbsp;</span>
              <Link
                href="https://cellphones.com.vn/thiet-bi-am-thanh/micro-thu-am.html"
                className="multiple-link"
              >
                <span>Mic thu âm</span>
              </Link>{" "}
              <span style={{ display: "none" }}>,&nbsp;</span>
            </div>{" "}
            <div className="icon-right">
              <svg
                height={15}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
              >
                <path d="M96 480c-8.188 0-16.38-3.125-22.62-9.375c-12.5-12.5-12.5-32.75 0-45.25L242.8 256L73.38 86.63c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l192 192c12.5 12.5 12.5 32.75 0 45.25l-192 192C112.4 476.9 104.2 480 96 480z"></path>
              </svg>
            </div>
          </div>
        </div>
        <div className="label-menu-tree">
          <div className="label-item multiple">
            <div className="right-content">
              <i className="icons-cate"></i>{" "}
              <Link
                href="https://cellphones.com.vn/do-choi-cong-nghe.html"
                className="multiple-link"
              >
                <span>Đồng hồ</span>
              </Link>{" "}
              <span>,&nbsp;</span>
              <Link
                href="https://cellphones.com.vn/phu-kien/camera.html"
                className="multiple-link"
              >
                <span>Camera</span>
              </Link>{" "}
              <span style={{ display: "none" }}>,&nbsp;</span>
            </div>{" "}
            <div className="icon-right">
              <svg
                height={15}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
              >
                <path d="M96 480c-8.188 0-16.38-3.125-22.62-9.375c-12.5-12.5-12.5-32.75 0-45.25L242.8 256L73.38 86.63c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l192 192c12.5 12.5 12.5 32.75 0 45.25l-192 192C112.4 476.9 104.2 480 96 480z"></path>
              </svg>
            </div>
          </div>
        </div>
        <div className="label-menu-tree">
          <div className="label-item multiple">
            <div className="right-content">
              <i className="icons-cate"></i>{" "}
              <Link
                href="https://cellphones.com.vn/do-gia-dung.html
"
                className="multiple-link"
              >
                <span>Đồ gia dụng</span>
              </Link>{" "}
              <span>,&nbsp;</span>
              <Link
                href="https://cellphones.com.vn/nha-thong-minh/suc-khoe-lam-dep.html"
                className="multiple-link"
              >
                <span>Làm đẹp</span>
              </Link>{" "}
              <span style={{ display: "none" }}>,&nbsp;</span>
            </div>{" "}
            <div className="icon-right">
              <svg
                height={15}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
              >
                <path d="M96 480c-8.188 0-16.38-3.125-22.62-9.375c-12.5-12.5-12.5-32.75 0-45.25L242.8 256L73.38 86.63c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l192 192c12.5 12.5 12.5 32.75 0 45.25l-192 192C112.4 476.9 104.2 480 96 480z"></path>
              </svg>
            </div>
          </div>
        </div>
        <div className="label-menu-tree">
          <Link
            href="https://cellphones.com.vn/phu-kien.html"
            target="_self"
            className="label-item"
          >
            <div className="right-content">
              <i className="icons-cate"></i>{" "}
              <span className="single-link">Phụ kiện</span>
            </div>{" "}
            <div className="icon-right">
              <svg
                height={15}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
              >
                <path d="M96 480c-8.188 0-16.38-3.125-22.62-9.375c-12.5-12.5-12.5-32.75 0-45.25L242.8 256L73.38 86.63c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l192 192c12.5 12.5 12.5 32.75 0 45.25l-192 192C112.4 476.9 104.2 480 96 480z"></path>
              </svg>
            </div>
          </Link>
        </div>
        <div className="label-menu-tree">
          <div className="label-item multiple">
            <div className="right-content">
              <i className="icons-cate"></i>{" "}
              <Link
                href="https://cellphones.com.vn/may-tinh-de-ban.html"
                className="multiple-link"
              >
                <span>PC</span>
              </Link>{" "}
              <span>,&nbsp;</span>
              <Link
                href="https://cellphones.com.vn/man-hinh.html"
                className="multiple-link"
              >
                <span>Màn hình</span>
              </Link>{" "}
              <span>,&nbsp;</span>
              <Link
                href="https://cellphones.com.vn/may-in.html"
                className="multiple-link"
              >
                <span>Máy in</span>
              </Link>{" "}
              <span style={{ display: "none" }}>,&nbsp;</span>
            </div>{" "}
            <div className="icon-right">
              <svg
                height={15}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
              >
                <path d="M96 480c-8.188 0-16.38-3.125-22.62-9.375c-12.5-12.5-12.5-32.75 0-45.25L242.8 256L73.38 86.63c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l192 192c12.5 12.5 12.5 32.75 0 45.25l-192 192C112.4 476.9 104.2 480 96 480z"></path>
              </svg>
            </div>
          </div>
        </div>
        <div className="label-menu-tree">
          <div className="label-item multiple">
            <div className="right-content">
              <i className="icons-cate"></i>{" "}
              <Link
                href="https://cellphones.com.vn/tivi.html"
                className="multiple-link"
              >
                <span>Tivi</span>
              </Link>{" "}
              <span>,&nbsp;</span>
              <Link
                href="https://cellphones.com.vn/dien-may.html"
                className="multiple-link"
              >
                <span>Điện máy</span>
              </Link>{" "}
              <span style={{ display: "none" }}>,&nbsp;</span>
            </div>{" "}
            <div className="icon-right">
              <svg
                height={15}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
              >
                <path d="M96 480c-8.188 0-16.38-3.125-22.62-9.375c-12.5-12.5-12.5-32.75 0-45.25L242.8 256L73.38 86.63c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l192 192c12.5 12.5 12.5 32.75 0 45.25l-192 192C112.4 476.9 104.2 480 96 480z"></path>
              </svg>
            </div>
          </div>
        </div>
        <div className="label-menu-tree">
          <Link
            href="https://cellphones.com.vn/thu-cu-doi-moi"
            target="_self"
            className="label-item"
          >
            <div className="right-content">
              <i className="icons-cate"></i>{" "}
              <span className="single-link">Thu cũ đổi mới</span>
            </div>{" "}
            <div className="icon-right">
              <svg
                height={15}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
              >
                <path d="M96 480c-8.188 0-16.38-3.125-22.62-9.375c-12.5-12.5-12.5-32.75 0-45.25L242.8 256L73.38 86.63c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l192 192c12.5 12.5 12.5 32.75 0 45.25l-192 192C112.4 476.9 104.2 480 96 480z"></path>
              </svg>
            </div>
          </Link>
        </div>
        <div className="label-menu-tree">
          <Link
            href="https://cellphones.com.vn/hang-cu.html"
            target="_self"
            className="label-item"
          >
            <div className="right-content">
              <i className="icons-cate"></i>{" "}
              <span className="single-link">Hàng cũ</span>
            </div>{" "}
            <div className="icon-right">
              <svg
                height={15}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
              >
                <path d="M96 480c-8.188 0-16.38-3.125-22.62-9.375c-12.5-12.5-12.5-32.75 0-45.25L242.8 256L73.38 86.63c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l192 192c12.5 12.5 12.5 32.75 0 45.25l-192 192C112.4 476.9 104.2 480 96 480z"></path>
              </svg>
            </div>
          </Link>
        </div>
        <div className="label-menu-tree">
          <Link
            href="https://cellphones.com.vn/danh-sach-khuyen-mai"
            target="_self"
            className="label-item"
          >
            <div className="right-content">
              <i className="icons-cate"></i>{" "}
              <span className="single-link">Khuyến mãi</span>
            </div>{" "}
            <div className="icon-right">
              <svg
                height={15}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
              >
                <path d="M96 480c-8.188 0-16.38-3.125-22.62-9.375c-12.5-12.5-12.5-32.75 0-45.25L242.8 256L73.38 86.63c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l192 192c12.5 12.5 12.5 32.75 0 45.25l-192 192C112.4 476.9 104.2 480 96 480z"></path>
              </svg>
            </div>
          </Link>
        </div>
        <div className="label-menu-tree">
          <Link
            href="https://cellphones.com.vn/sforum"
            target="_self"
            className="label-item"
          >
            <div className="right-content">
              <i className="icons-cate"></i>{" "}
              <span className="single-link">Tin công nghệ</span>
            </div>{" "}
            <div className="icon-right">
              <svg
                height={15}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
              >
                <path d="M96 480c-8.188 0-16.38-3.125-22.62-9.375c-12.5-12.5-12.5-32.75 0-45.25L242.8 256L73.38 86.63c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0l192 192c12.5 12.5 12.5 32.75 0 45.25l-192 192C112.4 476.9 104.2 480 96 480z"></path>
              </svg>
            </div>
          </Link>
        </div>
      </div>
      <div className="menu-tree-child columns box m-0">
        {categories.map((firstDepthCategory) => (
          <div
            className="menu-child-item column group is-one-fifth"
            key={firstDepthCategory.id}
          >
            <strong className="group-title">{firstDepthCategory.name}</strong>

            {firstDepthCategory?.subCategories?.length > 0 &&
              firstDepthCategory.subCategories.map((secondDepthCategory) => (
                <div
                  className="menu-child-item column menu-item"
                  key={secondDepthCategory.id}
                >
                  <Link
                    href={`/category/${secondDepthCategory.id}`}
                    target="_self"
                    className="label-wrapper"
                  >
                    <div className="label-item">
                      <span>{secondDepthCategory.name}</span>

                      <Image
                        width={25}
                        height={25}
                        src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/menu-icon-hot1.png"
                        alt="HOT and NEW"
                        loading="lazy"
                        className="label-tag"
                      />
                    </div>
                  </Link>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}
