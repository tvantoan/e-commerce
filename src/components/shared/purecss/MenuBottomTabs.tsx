import Image from "next/image";
import Link from "next/link";
export default function MenuBottomTabs() {
  return (
    <div
      id="menu-bottom-tabs"
      className="tabs is-centered bannerTopHead menu-mobile-reponsive"
    >
      <ul>
        <li className="menu-bottom-item is-active">
          <Link href="https://cellphones.com.vn/">
            <span className="icon">
              <svg
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21 17.9668V10.1503C21 8.93937 20.4604 7.7925 19.5301 7.02652L14.5301 2.90935C13.0577 1.69688 10.9423 1.69689 9.46986 2.90935L4.46986 7.02652C3.53964 7.7925 3 8.93937 3 10.1503V17.9668C3 20.1943 4.79086 22 7 22H17C19.2091 22 21 20.1943 21 17.9668Z"
                  stroke="#71717A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                ></path>{" "}
                <path
                  d="M10 18H14"
                  stroke="#71717A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                ></path>
              </svg>
            </span>{" "}
            <span>Trang chủ</span>
          </Link>
        </li>{" "}
        <li className="menu-bottom-item">
          <a>
            <span className="icon">
              <svg
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.75 2H5.75C4.64543 2 3.75 2.89543 3.75 4V19.1543C3.75 20.5396 5.12412 21.5053 6.42744 21.0361L7.9892 20.4739C8.47721 20.2982 9.01439 20.319 9.48737 20.5318L11.9293 21.6307C12.4512 21.8655 13.0488 21.8655 13.5707 21.6307L16.0126 20.5318C16.4856 20.319 17.0228 20.2982 17.5108 20.4739L19.0726 21.0361C20.3759 21.5053 21.75 20.5396 21.75 19.1543V4C21.75 2.89543 20.8546 2 19.75 2Z"
                  fill="white"
                  stroke="#71717A"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                ></path>{" "}
                <path
                  d="M8.75 7H12.75M8.75 11H16.75M8.75 15H16.75"
                  stroke="#71717A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                ></path>
              </svg>
            </span>{" "}
            <span>Danh mục</span>
          </a>
        </li>{" "}
        <li className="menu-bottom-item">
          <Link href="https://cellphones.com.vn/dia-chi-cua-hang">
            <span className="icon">
              <svg
                width={25}
                height={24}
                viewBox="0 0 25 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8.31965 22H16.6804C18.9891 22 20.8607 20.214 20.8607 18.0108V13.133C20.8607 12.4248 21.1555 11.7456 21.6803 11.2448C22.8962 10.0845 22.7381 8.16205 21.3475 7.19691L14.9588 2.763C13.4929 1.74567 11.5071 1.74567 10.0412 2.763L3.65251 7.19692C2.26187 8.16205 2.10381 10.0845 3.31969 11.2448C3.84447 11.7456 4.1393 12.4248 4.1393 13.133V18.0108C4.1393 20.214 6.0109 22 8.31965 22Z"
                  stroke="#71717A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                ></path>{" "}
                <path
                  d="M8.8999 12.2559V9H15.8999V11.8162L14.9133 10.5942H10.4941V11.339L12.498 13.514L12.37 13.6971L8.8999 12.2559Z"
                  fill="#71717A"
                ></path>{" "}
                <path
                  d="M8.8999 18.1179V15.196L9.99703 16.5234H14.3057V15.1693L12.3554 12.933L12.4907 12.7543L15.8999 14.3643V18.1179H8.8999Z"
                  fill="#71717A"
                ></path>
              </svg>
            </span>{" "}
            <span>Cửa hàng</span>
          </Link>
        </li>{" "}
        <li className="menu-bottom-item about-smember">
          <a>
            <span className="count-cart">0</span>{" "}
            <span className="icon">
              <svg
                width={19}
                height={22}
                viewBox="0 0 19 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.375 3.48633C7.375 2.92274 7.59888 2.38224 7.9974 1.98373C8.39591 1.58521 8.93641 1.36133 9.5 1.36133C10.0636 1.36133 10.6041 1.58521 11.0026 1.98373C11.4011 2.38224 11.625 2.92274 11.625 3.48633C12.8452 4.06329 13.8854 4.96142 14.6341 6.08446C15.3827 7.20749 15.8117 8.51309 15.875 9.86133V13.0488C15.955 13.7094 16.1889 14.342 16.558 14.8956C16.9271 15.4492 17.421 15.9085 18 16.2363H1C1.579 15.9085 2.07292 15.4492 2.44201 14.8956C2.8111 14.342 3.04504 13.7094 3.125 13.0488V9.86133C3.18828 8.51309 3.61726 7.20749 4.36595 6.08446C5.11464 4.96142 6.15482 4.06329 7.375 3.48633Z"
                  stroke="#71717A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>{" "}
                <path
                  d="M6.3125 16.2363V17.2988C6.3125 18.1442 6.64832 18.955 7.2461 19.5527C7.84387 20.1505 8.65462 20.4863 9.5 20.4863C10.3454 20.4863 11.1561 20.1505 11.7539 19.5527C12.3517 18.955 12.6875 18.1442 12.6875 17.2988V16.2363"
                  stroke="#71717A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </span>{" "}
            <span>Thông báo</span>
          </a>
        </li>{" "}
        <li className="menu-bottom-item">
          <a>
            <span className="icon">
              <svg
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx={12}
                  cy={10}
                  r={3}
                  stroke="#71717A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                ></circle>{" "}
                <path
                  d="M5.44116 19.5488C6.43459 16.8918 8.99637 15 12 15C15.0036 15 17.5654 16.8918 18.5588 19.5488"
                  stroke="#71717A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                ></path>{" "}
                <path
                  d="M22 12C22 15.0134 20.6672 17.7154 18.5588 19.5488C16.8031 21.0756 14.5095 22 12 22C9.49052 22 7.19694 21.0756 5.44117 19.5488C3.33285 17.7154 2 15.0134 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
                  stroke="#71717A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </span>{" "}
            <span>Tài khoản</span>
          </a>
        </li>
      </ul>{" "}
      <div
        id="menu-mobile"
        className="menu-wrapper space-bread-crumb"
        style={{ display: "none" }}
      >
        <div className="menu-tree"></div>{" "}
        <div className="menu-tree-child box m-0">
          <div className="box-title">
            <Link
              href="https://cellphones.com.vn/mobile.html"
              target="_self"
              className="box-title__title"
            >
              {" "}
              Điện thoại
            </Link>{" "}
            <Link
              href="https://cellphones.com.vn/mobile.html"
              target="_self"
              className="box-title__btn-show-all"
            >
              Xem tất cả
            </Link>
          </div>{" "}
          <div className="mt-1">
            <strong className="group-title">Hãng điện thoại</strong>{" "}
            <div className="group-list">
              <div className="menu-child-item group">
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/apple.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <Image
                            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/iPhone-240x50.png"
                            height={50}
                            alt="iPhone"
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/samsung.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <Image
                            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/Samsung-240x50.png"
                            height={50}
                            alt="Samsung"
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/xiaomi.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <Image
                            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/XIAOMI-new-240x50.png"
                            height={50}
                            alt="Xiaomi"
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/oppo.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <Image
                            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/Oppo-240x50.png"
                            height={50}
                            alt="OPPO"
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/tecno.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <Image
                            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/TECNO-240x50.png"
                            height={50}
                            alt="TECNO"
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/honor.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <Image
                            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/Honor-240x50.png"
                            height={50}
                            alt="HONOR"
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/nubia.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <Image
                            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/Nubia-240x50.png"
                            height={50}
                            alt="Nubia"
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/sony.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <Image
                            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/SONY-240x50.png"
                            height={50}
                            alt="Sony"
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/nokia.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <Image
                            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/Nokia-240x50.png"
                            height={50}
                            alt="Nokia"
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/huawei.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <Image
                            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/HUAWEI-240x50.png"
                            height={50}
                            alt="Huawei"
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/meizu.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <Image
                            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/MEIZU-240x50.png"
                            height={50}
                            alt="Meizu"
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/infinix.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <Image
                            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/Infinix-240x50.png"
                            height={50}
                            alt="Infinix"
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/nothing-phone.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <Image
                            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/Nothing-240x50.png"
                            height={50}
                            alt="Nothing Phone"
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/realme.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <Image
                            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/Realme-240x50.png"
                            height={50}
                            alt="realme"
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/itel.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <Image
                            src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:50/q:90/plain/https://cellphones.com.vn/media/wysiwyg/Web/Brand/Itel-240x50.png"
                            height={50}
                            alt="Itel"
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/dien-thoai-pho-thong.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>Điện thoại phổ thông</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-1">
            <strong className="group-title">Phân khúc giá</strong>{" "}
            <div className="group-list">
              <div className="menu-child-item group">
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/bo-loc/dien-thoai-gia-re-duoi-2-trieu"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>Dưới 2 triệu</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/bo-loc/dien-thoai-tu-2-4-trieu"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>Từ 2 - 4 triệu</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/bo-loc/dien-thoai-tu-4-7-trieu"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>Từ 4 - 7 triệu</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/bo-loc/dien-thoai-tu-7-13-trieu"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>Từ 7 - 13 triệu</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/bo-loc/dien-thoai-tu-13-20-trieu"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>Từ 13 - 20 triệu</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/bo-loc/dien-thoai-tren-20-trieu"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>Trên 20 triệu</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-1">
            <strong className="group-title">Điện thoại HOT ⚡</strong>{" "}
            <div className="group-list">
              <div className="menu-child-item group">
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/apple/iphone-17.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>iPhone 17</span>{" "}
                          <Image
                            src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/menu-icon-hot1.png"
                            alt="HOT and NEW"
                            loading="lazy"
                            className="label-tag"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/apple/iphone-air.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>iPhone Air</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/iphone-17e.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>iPhone 17e</span>{" "}
                          <Image
                            src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/menu-icon-moi1.png"
                            alt="HOT and NEW"
                            loading="lazy"
                            className="label-tag"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/mobile/apple/iphone-16.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>iPhone 16</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/dien-thoai-samsung-galaxy-s26-ultra.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>Galaxy S26 Ultra</span>{" "}
                          <Image
                            src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/menu-icon-moi1.png"
                            alt="HOT and NEW"
                            loading="lazy"
                            className="label-tag"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/dien-thoai-samsung-galaxy-z-fold-7.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>Galaxy Z Fold7</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/dien-thoai-oppo-find-x9-ultra.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>OPPO Find X9 Ultra</span>{" "}
                          <Image
                            src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/menu-icon-moi1.png"
                            alt="HOT and NEW"
                            loading="lazy"
                            className="label-tag"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/dien-thoai-xiaomi-17t-pro.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>Xiaomi 17T Pro</span>{" "}
                          <Image
                            src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/menu-icon-moi1.png"
                            alt="HOT and NEW"
                            loading="lazy"
                            className="label-tag"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/dien-thoai-xiaomi-redmi-note-15.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>Redmi Note 15</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/dien-thoai-oppo-reno15.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>OPPO Reno15</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/dien-thoai-samsung-galaxy-a57.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>Galaxy A57 5G</span>{" "}
                          <Image
                            src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/menu-icon-moi1.png"
                            alt="HOT and NEW"
                            loading="lazy"
                            className="label-tag"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/dien-thoai-honor-x8d.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>HONOR X8d</span>{" "}
                          <Image
                            src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/menu-icon-moi1.png"
                            alt="HOT and NEW"
                            loading="lazy"
                            className="label-tag"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/dien-thoai-samsung-galaxy-s25-edge.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>Galaxy S25 Edge</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="group-item">
                    <div className="menu-child-item menu-item">
                      <Link
                        href="https://cellphones.com.vn/iphone-17-pro.html"
                        target="_self"
                        className="label-wrapper"
                      >
                        <div className="label-item">
                          <span>iPhone 17 Pro</span>{" "}
                          <Image
                            src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/menu-icon-hot1.png"
                            alt="HOT and NEW"
                            loading="lazy"
                            className="label-tag"
                          />
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>{" "}
      <div
        id="footer-mobile"
        data-fetch-key="FooterMobile:0"
        style={{ display: "none" }}
      >
        <div className="footer-mobile-banner"></div>{" "}
        <div className="footer-mobile-container">
          <div className="content-block">
            <p className="box-title">Thông tin tài khoản</p>{" "}
            <div className="box-content">
              <div className="list-check-info info-user">
                <Link
                  className="item-check-info check-smember cta-smember"
                  rel="nofollow"
                  href="https://smember.com.vn/?company_id=cellphones"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 17.52 17.52"
                  >
                    <defs>
                      <style>{`
                                    .cls-1,
                                    .cls-2 {
                                        fill: none;
                                        stroke: #231f20;
                                        stroke-linecap: round;
                                        stroke-linejoin: round;
                                    }

                                    .cls-2 {
                                        stroke-width: 1.07px;
                                    }`}</style>
                    </defs>{" "}
                    <g id="Layer_2" data-name="Layer 2">
                      <g id="Layer_1-2" data-name="Layer 1">
                        <rect
                          x="6.36"
                          y="5.47"
                          width="4.81"
                          height="4.81"
                          rx="2.4"
                          className="cls-1"
                        ></rect>{" "}
                        <circle
                          cx="8.76"
                          cy="8.76"
                          r="8.22"
                          className="cls-2"
                        ></circle>{" "}
                        <path
                          d="M12.55,12H5a1.33,1.33,0,0,0-1.32,1.33v1.88a8.19,8.19,0,0,0,10.22,0V13.31A1.33,1.33,0,0,0,12.55,12Z"
                          className="cls-2"
                        ></path>
                      </g>
                    </g>
                  </svg>{" "}
                  <p>Tran Van Toan</p>
                </Link>
              </div>
            </div>
          </div>{" "}
          <div className="content-block">
            <p className="box-title">Tra cứu thông tin</p>{" "}
            <div className="box-content">
              <div className="list-check-info">
                <Link
                  rel="nofollow"
                  href="https://smember.com.vn/?company_id=cellphones"
                  className="item-check-info check-smember cta-smember"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 17.52 17.52"
                  >
                    <defs>
                      <style>{`
                                    .cls-1,
                                    .cls-2 {
                                        fill: none;
                                        stroke: #231f20;
                                        stroke-linecap: round;
                                        stroke-linejoin: round;
                                    }

                                    .cls-2 {
                                        stroke-width: 1.07px;
                                    }`}</style>
                    </defs>{" "}
                    <g id="Layer_2" data-name="Layer 2">
                      <g id="Layer_1-2" data-name="Layer 1">
                        <rect
                          x="6.36"
                          y="5.47"
                          width="4.81"
                          height="4.81"
                          rx="2.4"
                          className="cls-1"
                        ></rect>{" "}
                        <circle
                          cx="8.76"
                          cy="8.76"
                          r="8.22"
                          className="cls-2"
                        ></circle>{" "}
                        <path
                          d="M12.55,12H5a1.33,1.33,0,0,0-1.32,1.33v1.88a8.19,8.19,0,0,0,10.22,0V13.31A1.33,1.33,0,0,0,12.55,12Z"
                          className="cls-2"
                        ></path>
                      </g>
                    </g>
                  </svg>{" "}
                  <p>Smember</p>
                </Link>{" "}
                <Link
                  rel="nofollow"
                  href="https://smember.com.vn/order?company_id=cellphones"
                  className="item-check-info check-history"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 17 22.42"
                  >
                    <defs>
                      <style>{`
                                    .cls-1,
                                    .cls-2 {
                                        fill: none;
                                        stroke: #231f20;
                                        stroke-linecap: round;
                                    }

                                    .cls-1 {
                                        stroke-linejoin: round;
                                        stroke-width: 1.07px;
                                    }

                                    .cls-2 {
                                        stroke-miterlimit: 10;
                                        stroke-width: 1.5px;
                                    }`}</style>
                    </defs>{" "}
                    <g id="Layer_2" data-name="Layer 2">
                      <g id="Layer_1-2" data-name="Layer 1">
                        <circle
                          cx="12.44"
                          cy="16.6"
                          r="3.56"
                          className="cls-1"
                        ></circle>{" "}
                        <path
                          d="M5.4,5.67V2.91A2.37,2.37,0,0,1,7.76.54h0a2.37,2.37,0,0,1,2.37,2.37V5.67"
                          className="cls-1"
                        ></path>{" "}
                        <path
                          d="M7.62,18.25H3A2.44,2.44,0,0,1,.54,15.63l.85-10.9A.76.76,0,0,1,2.15,4H13.37a.77.77,0,0,1,.77.7L14.7,12"
                          className="cls-1"
                        ></path>{" "}
                        <line
                          x1="14.7"
                          y1="19.67"
                          x2="16.25"
                          y2="21.67"
                          className="cls-2"
                        ></line>
                      </g>
                    </g>
                  </svg>{" "}
                  <p>Lịch sử mua hàng</p>
                </Link>{" "}
                <Link
                  rel="nofollow"
                  href="https://smember.com.vn/order?company_id=cellphones"
                  className="item-check-info check-delivery-tracking cta-tra-cuu-dh"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 44.22 25.85"
                    style={{ width: "auto" }}
                  >
                    <defs>
                      <style>{`
                                    .check-delivery-tracking .cls-1,
                                    .check-delivery-tracking .cls-2,
                                    .check-delivery-tracking .cls-3 {
                                        fill: none;
                                        stroke: #fff;
                                        stroke-linecap: round;
                                        stroke-linejoin: round;
                                    }

                                    .check-delivery-tracking .cls-1 {
                                        stroke-width: 1.66px;
                                    }

                                    .check-delivery-tracking .cls-2 {
                                        stroke-width: 1.66px;
                                    }

                                    .check-delivery-tracking .cls-3 {
                                        stroke-width: 1.8px;
                                    }`}</style>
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
                  </svg>{" "}
                  <p>Tra cứu đơn hàng</p>
                </Link>{" "}
                <Link
                  rel="nofollow"
                  href="https://dienthoaivui.com.vn/tracuu"
                  className="item-check-info check-warranty"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16.54 18.52"
                  >
                    <defs>
                      <style>{`
                                    .check-warranty path {
                                        fill: #d70018;
                                    }

                                    .check-warranty .cls-1 {
                                        fill: none;
                                        stroke: #231f20;
                                        stroke-linecap: round;
                                        stroke-linejoin: round;
                                        stroke-width: 1.07px;
                                    }`}</style>
                    </defs>{" "}
                    <g id="Layer_2" data-name="Layer 2">
                      <g id="Layer_1-2" data-name="Layer 1">
                        <path
                          d="M10.63,17,8.27,18,5.92,17A8.7,8.7,0,0,1,.54,9V1.71L8.27.54,16,1.71V9A8.72,8.72,0,0,1,10.63,17Z"
                          className="cls-1"
                        ></path>{" "}
                        <path d="M5.84,4.11c1.3,0,1.82.62,1.82,1.86v.39c0,.89-.25,1.44-1,1.67.81.23,1.12.88,1.12,1.8v.71a1.72,1.72,0,0,1-1.92,2H4V4.11ZM5.61,7.67c.74,0,1.13-.24,1.13-1.11v-.5c0-.74-.26-1.1-.93-1.1H4.89V7.67Zm.27,4c.69,0,1-.36,1-1.14V9.77c0-.94-.37-1.25-1.18-1.25H4.89v3.13Z"></path>{" "}
                        <path d="M9.59,8.73V12.5H8.66V4.11h.93V7.89h2.07V4.11h.93V12.5h-.93V8.73Z"></path>
                      </g>
                    </g>
                  </svg>{" "}
                  <p>Tình trạng Bảo Hành</p>
                </Link>{" "}
                <Link
                  href="https://hddt.cellphones.com.vn/"
                  className="item-check-info check-receipt-vat"
                >
                  <svg
                    id="clipboard"
                    xmlns="http://www.w3.org/2000/svg"
                    width="17.5"
                    height={20}
                    viewBox="0 0 17.5 20"
                  >
                    <path
                      id="Path_974"
                      data-name="Path 974"
                      d="M18.875,2.5H13.25a2.5,2.5,0,0,0-5,0H2.625A.625.625,0,0,0,2,3.125v16.25A.625.625,0,0,0,2.625,20h16.25a.625.625,0,0,0,.625-.625V3.125A.625.625,0,0,0,18.875,2.5ZM10.75,1.25A1.25,1.25,0,1,1,9.5,2.5,1.25,1.25,0,0,1,10.75,1.25Zm7.5,17.5h-15v-15h2.5V5.625a.625.625,0,0,0,.625.625h8.75a.625.625,0,0,0,.625-.625V3.75h2.5Z"
                      transform="translate(-2)"
                      fill="#d70018"
                    ></path>{" "}
                    <line
                      id="Line_55"
                      data-name="Line 55"
                      x2="11.625"
                      transform="translate(3 8.4)"
                      fill="none"
                      stroke="#d70018"
                      strokeWidth={1}
                    ></line>{" "}
                    <line
                      id="Line_56"
                      data-name="Line 56"
                      x2="11.625"
                      transform="translate(3 10.8)"
                      fill="none"
                      stroke="#d70018"
                      strokeWidth={1}
                    ></line>{" "}
                    <line
                      id="Line_57"
                      data-name="Line 57"
                      x2="11.625"
                      transform="translate(3 13.2)"
                      fill="none"
                      stroke="#d70018"
                      strokeWidth={1}
                    ></line>{" "}
                    <line
                      id="Line_58"
                      data-name="Line 58"
                      x2={11}
                      transform="translate(3 15.6)"
                      fill="none"
                      stroke="#d70018"
                      strokeWidth={1}
                    ></line>
                  </svg>{" "}
                  <p>Tra cứu HĐ VAT</p>
                </Link>{" "}
                <Link
                  href="https://cellphones.com.vn/dich-vu-khach-hang-doanh-nghiep"
                  className="item-check-info b2b"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    version="1.0"
                    width="512.000000pt"
                    height="512.000000pt"
                    viewBox="0 0 512.000000 512.000000"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <g
                      transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)"
                      fill="#D70018"
                      stroke="none"
                    >
                      <path d="M2088 4811 c-159 -51 -290 -182 -338 -339 -25 -79 -28 -248 -6 -291 25 -47 94 -65 151 -39 35 16 55 57 55 110 0 63 19 166 36 200 23 45 91 108 143 132 44 20 58 21 421 21 271 0 386 -3 416 -12 56 -18 128 -75 158 -126 25 -43 46 -139 46 -215 0 -77 40 -122 110 -122 84 0 110 42 110 178 0 197 -83 350 -245 451 -109 68 -131 71 -589 70 -369 0 -417 -2 -468 -18z"></path>{" "}
                      <path d="M181 4016 c-50 -27 -50 -34 -51 -448 0 -385 0 -387 25 -466 58 -184 203 -329 387 -387 70 -22 97 -25 234 -25 l154 0 0 -450 0 -450 -200 0 c-133 0 -208 -4 -225 -12 -72 -33 -72 -163 0 -196 36 -17 554 -17 590 0 34 15 55 56 55 108 l0 40 64 0 c59 0 64 -2 70 -23 17 -70 98 -113 156 -84 17 9 30 13 28 9 -2 -4 -15 -29 -28 -57 -46 -95 -25 -232 47 -307 108 -113 265 16 177 144 -35 50 -28 73 46 142 62 57 101 71 128 44 26 -26 13 -68 -38 -122 -65 -69 -91 -129 -91 -211 0 -121 77 -235 160 -235 73 0 130 73 110 143 -5 19 -16 40 -24 47 -8 7 -15 27 -15 45 0 25 9 41 40 69 46 42 82 46 104 14 22 -31 20 -45 -9 -80 -69 -81 -94 -205 -61 -292 44 -115 119 -167 191 -133 72 34 92 115 45 179 -28 38 -26 74 6 95 24 15 29 15 53 2 22 -13 26 -21 23 -55 -10 -131 -11 -129 43 -184 112 -114 243 -141 366 -77 39 20 75 48 94 73 l30 40 80 0 c67 0 88 4 131 26 45 24 124 97 124 116 0 4 39 7 88 7 79 0 92 3 142 31 31 17 70 50 89 76 33 44 35 45 75 37 162 -30 326 113 326 282 0 64 -32 146 -76 197 l-36 42 81 0 81 0 0 -40 c0 -52 21 -93 55 -108 36 -17 554 -17 590 0 72 33 72 163 0 196 -17 8 -92 12 -225 12 l-200 0 0 450 0 450 154 0 c137 0 164 3 234 25 184 58 329 203 387 387 25 79 25 82 25 464 0 418 -1 428 -55 452 -40 19 -4720 17 -4754 -2z m4587 -503 c-5 -332 -10 -360 -73 -445 -19 -27 -56 -64 -83 -83 -78 -58 -122 -67 -352 -72 -113 -2 -218 -9 -233 -15 -56 -22 -57 -27 -57 -508 l0 -440 -94 0 c-87 0 -97 -2 -125 -26 -19 -15 -33 -39 -37 -61 l-7 -35 -336 336 c-340 339 -344 343 -408 337 -11 -1 -99 -37 -195 -80 -204 -93 -218 -106 -218 -207 0 -94 -27 -146 -92 -180 l-28 -15 1 193 0 193 172 142 172 143 508 0 c551 0 550 0 575 55 26 57 6 131 -43 153 -19 9 -169 12 -570 12 -299 0 -551 -3 -561 -7 -28 -10 -448 -363 -461 -387 -9 -15 -12 -109 -13 -339 l0 -319 35 -35 35 -35 103 4 c89 3 111 8 169 35 119 56 207 173 224 300 l6 50 85 38 85 38 369 -369 c384 -384 396 -399 354 -434 -39 -33 -62 -18 -239 158 -94 93 -181 175 -193 181 -81 41 -176 -34 -158 -126 5 -30 31 -62 136 -168 71 -73 129 -140 129 -150 0 -27 -29 -55 -58 -55 -18 0 -59 34 -156 129 -75 73 -143 132 -158 136 -69 18 -138 -42 -138 -118 0 -35 8 -47 85 -127 90 -93 99 -116 65 -150 -34 -34 -57 -25 -150 65 -78 75 -93 85 -125 85 -52 0 -94 -25 -111 -67 -20 -46 -11 -83 32 -134 39 -46 40 -55 18 -87 -12 -17 -24 -22 -47 -20 -32 3 -32 3 -38 73 -11 144 -80 227 -231 278 -10 4 -18 13 -18 22 0 30 -42 104 -83 144 -25 25 -64 50 -97 62 -53 19 -57 23 -74 72 -25 70 -103 148 -173 173 -49 17 -53 21 -72 74 -41 111 -144 183 -266 184 -87 1 -169 -35 -217 -95 l-31 -39 -79 0 -78 0 0 370 0 370 600 0 c652 0 643 -1 668 55 27 58 5 133 -45 153 -20 8 -276 13 -873 15 -770 2 -849 4 -895 20 -102 35 -198 131 -231 232 -14 41 -18 106 -22 348 l-4 297 2212 0 2212 0 -4 -297z"></path>{" "}
                      <path d="M179 2815 c-14 -8 -31 -27 -38 -42 -8 -21 -11 -306 -9 -1098 l3 -1070 32 -68 c42 -89 122 -168 210 -210 l68 -32 2115 0 2115 0 70 34 c90 45 162 117 206 206 l34 70 3 1070 c2 794 -1 1077 -9 1098 -29 69 -163 76 -195 10 -5 -10 -11 -488 -14 -1063 -6 -1167 0 -1081 -78 -1152 -23 -21 -57 -40 -79 -45 -50 -10 -4056 -10 -4106 0 -22 5 -56 24 -79 45 -78 71 -72 -15 -78 1152 -3 575 -9 1053 -14 1063 -20 42 -106 60 -157 32z"></path>
                    </g>
                  </svg>{" "}
                  <p>
                    Khách hàng <br />
                    doanh nghiệp
                  </p>
                </Link>
              </div>
            </div>
          </div>{" "}
          <div className="content-block">
            <p className="box-title">Thông tin liên hệ</p>{" "}
            <div className="box-content">
              <div className="list-about">
                <Link
                  href="tel:18002097"
                  className="item-about cta-goi-mua-hang"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 30.83 30.94"
                  >
                    <defs></defs>{" "}
                    <g id="Layer_2" data-name="Layer 2">
                      <g id="Layer_1-2" data-name="Layer 1">
                        <path
                          d="M6.78,20.27a31,31,0,0,0,10.29,8.06A15.91,15.91,0,0,0,22.82,30h.41a4.77,4.77,0,0,0,3.7-1.59,0,0,0,0,0,0,0,14.62,14.62,0,0,1,1.17-1.2c.28-.28.57-.56.85-.85A2.91,2.91,0,0,0,29,22L25.33,18.4a2.94,2.94,0,0,0-2.13-1,3.07,3.07,0,0,0-2.15,1l-2.16,2.17c-.2-.12-.4-.22-.6-.32a6.74,6.74,0,0,1-.66-.36,22.82,22.82,0,0,1-5.47-5A13.11,13.11,0,0,1,10.32,12c.56-.52,1.09-1.05,1.61-1.58l.55-.56a3.07,3.07,0,0,0,1-2.17,3.08,3.08,0,0,0-1-2.18l-1.8-1.8L10.07,3c-.4-.41-.82-.83-1.23-1.21A3,3,0,0,0,6.72.9a3.07,3.07,0,0,0-2.15.94L2.31,4.09a4.64,4.64,0,0,0-1.38,3,11.09,11.09,0,0,0,.84,4.83,28.11,28.11,0,0,0,5,8.37Z"
                          className="cls-1"
                        ></path>
                      </g>
                    </g>
                  </svg>{" "}
                  <div className="text">
                    Mua hàng <br /> Bảo hành <strong>1800.2097</strong> (7h30 -
                    22h00)
                  </div>
                </Link>
                <Link
                  href="tel:18002063"
                  className="item-about cta-goi-mua-hang"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 30.83 30.94"
                  >
                    <defs></defs>{" "}
                    <g id="Layer_2" data-name="Layer 2">
                      <g id="Layer_1-2" data-name="Layer 1">
                        <path
                          d="M6.78,20.27a31,31,0,0,0,10.29,8.06A15.91,15.91,0,0,0,22.82,30h.41a4.77,4.77,0,0,0,3.7-1.59,0,0,0,0,0,0,0,14.62,14.62,0,0,1,1.17-1.2c.28-.28.57-.56.85-.85A2.91,2.91,0,0,0,29,22L25.33,18.4a2.94,2.94,0,0,0-2.13-1,3.07,3.07,0,0,0-2.15,1l-2.16,2.17c-.2-.12-.4-.22-.6-.32a6.74,6.74,0,0,1-.66-.36,22.82,22.82,0,0,1-5.47-5A13.11,13.11,0,0,1,10.32,12c.56-.52,1.09-1.05,1.61-1.58l.55-.56a3.07,3.07,0,0,0,1-2.17,3.08,3.08,0,0,0-1-2.18l-1.8-1.8L10.07,3c-.4-.41-.82-.83-1.23-1.21A3,3,0,0,0,6.72.9a3.07,3.07,0,0,0-2.15.94L2.31,4.09a4.64,4.64,0,0,0-1.38,3,11.09,11.09,0,0,0,.84,4.83,28.11,28.11,0,0,0,5,8.37Z"
                          className="cls-1"
                        ></path>
                      </g>
                    </g>
                  </svg>{" "}
                  <div className="text">
                    Khiếu nại <strong>1800.2063</strong> (8h00 - 21h30)
                  </div>
                </Link>{" "}
                <Link
                  href="https://cellphones.com.vn/dia-chi-cua-hang"
                  className="item-about cta-ch-gan-ban"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 23.22 30.36"
                  >
                    <defs>
                      <style>{`
                                    .cls-1 {
                                        fill: none;
                                        stroke: #fff;
                                        stroke-linecap: round;
                                        stroke-linejoin: round;
                                        stroke-width: 1.8px;
                                    }`}</style>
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
                  </svg>{" "}
                  <p className="text">Tìm cửa hàng gần nhất</p>
                </Link>
              </div>
            </div>{" "}
            <p className="box-title is-flex is-align-items-center">
              Mua sắm dễ dàng – Ưu đãi ngập tràn cùng app CellphoneS
            </p>{" "}
            <div className="app-downloader box-content">
              <div className="is-flex mt-2">
                <Image
                  src="https://cdn2.cellphones.com.vn/200x200,webp/media/wysiwyg/Web/Logo/QR_appGeneral-v2.png"
                  alt="QR tải app"
                  loading="lazy"
                  style={{ width: "40%" }}
                />{" "}
                <div className="is-flex is-flex-direction-column">
                  <Link
                    href="https://play.google.com/store/apps/details?id=vn.com.cellphones.android.smember"
                    rel="nofollow"
                  >
                    <Image
                      src="https://cdn2.cellphones.com.vn/300x,webp/media/wysiwyg/downloadANDROID.png"
                      alt="Tải app từ Google Play"
                      loading="lazy"
                    />
                  </Link>{" "}
                  <Link
                    href="https://apps.apple.com/vn/app/smember/id6502395577?l=vi"
                    rel="nofollow"
                  >
                    <Image
                      src="https://cdn2.cellphones.com.vn/300x,webp/media/wysiwyg/downloadiOS.png"
                      alt="Tải app từ App Store"
                      loading="lazy"
                    />
                  </Link>
                </div>
              </div>
            </div>{" "}
            <p className="box-title">Website thành viên</p>{" "}
            <div className="box-content">
              <div className="corp-members">
                <div className="corp-member">
                  <p className="corp-member__name">
                    Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính
                  </p>{" "}
                  <Link
                    rel="nofollow"
                    target="_blank"
                    href="https://dienthoaivui.com.vn"
                  >
                    <Image
                      src="https://cdn2.cellphones.com.vn/x30,webp/media/logo/corp-members/dienthoaivui.png"
                      alt="Hệ thống bảo hành và chăm sóc Điện thoại - Máy tính"
                      loading="lazy"
                    />
                  </Link>
                </div>
                <div className="corp-member">
                  <p className="corp-member__name">
                    Trung tâm bảo hành uỷ quyền Apple
                  </p>{" "}
                  <Link rel="nofollow" target="_blank" href="https://cares.vn/">
                    <Image
                      src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/Logo_CareS_1.png"
                      alt="Trung tâm bảo hành uỷ quyền Apple"
                      loading="lazy"
                    />
                  </Link>
                </div>
                <div className="corp-member">
                  <p className="corp-member__name">
                    Kênh thông tin giải trí công nghệ cho giới trẻ
                  </p>{" "}
                  <Link
                    rel="nofollow"
                    target="_blank"
                    href="https://schannel.vn/"
                  >
                    <Image
                      src="https://cdn2.cellphones.com.vn/x30,webp/media/logo/corp-members/schanel.png"
                      alt="Kênh thông tin giải trí công nghệ cho giới trẻ"
                      loading="lazy"
                    />
                  </Link>
                </div>
                <div className="corp-member">
                  <p className="corp-member__name">
                    Trang thông tin công nghệ mới nhất
                  </p>{" "}
                  <Link
                    rel="noopener"
                    target="_blank"
                    href="https://cellphones.com.vn/sforum"
                  >
                    <Image
                      src="https://cdn2.cellphones.com.vn/x30,webp/media/logo/corp-members/sforum.png"
                      alt="Trang thông tin công nghệ mới nhất"
                      loading="lazy"
                    />
                  </Link>
                </div>
              </div>
            </div>{" "}
            <p className="box-title">Kết nối với CellphoneS</p>{" "}
            <div className="is-flex box-content">
              <div className="social-logo">
                <Link
                  rel="nofollow"
                  target="_blank"
                  href="https://www.youtube.com/@CellphoneSOfficial"
                >
                  <Image
                    src="https://cdn2.cellphones.com.vn/44x,webp/media/logo/social/cellphones-youtube.png"
                    alt="CellphoneS Youtube Chanel"
                    loading="lazy"
                  />
                </Link>
              </div>
              <div className="social-logo">
                <Link
                  rel="nofollow"
                  target="_blank"
                  href="https://www.facebook.com/CellphoneSVietnam"
                >
                  <Image
                    src="https://cdn2.cellphones.com.vn/44x,webp/media/logo/social/cellphones-facebook.png"
                    alt="CellphoneS Fanpage"
                    loading="lazy"
                  />
                </Link>
              </div>
              <div className="social-logo">
                <Link
                  rel="nofollow"
                  target="_blank"
                  href="https://www.instagram.com/cellphonesvn/"
                >
                  <Image
                    src="https://cdn2.cellphones.com.vn/44x,webp/media/logo/social/cellphones-instagram.png"
                    alt="CellphoneS Instagram"
                    loading="lazy"
                  />
                </Link>
              </div>
              <div className="social-logo">
                <Link
                  rel="nofollow"
                  target="_blank"
                  href="https://www.tiktok.com/@cellphones.official"
                >
                  <Image
                    src="https://cdn2.cellphones.com.vn/44x,webp/media/logo/social/cellphones-tiktok.png"
                    alt="CellphoneS Tiktok"
                    loading="lazy"
                  />
                </Link>
              </div>
              <div className="social-logo">
                <Link
                  rel="nofollow"
                  target="_blank"
                  href="https://oa.zalo.me/3894196696036261863"
                >
                  <Image
                    src="https://cdn2.cellphones.com.vn/44x,webp/media/logo/social/cellphones-zalo.png"
                    alt="CellphoneS Zalo"
                    loading="lazy"
                  />
                </Link>
              </div>
            </div>
          </div>{" "}
          <div className="content-box">
            <p className="box-title">Chính sách mua hàng và bảo hành</p>{" "}
            <div className="box-content">
              <ul>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/chinh-sach-giao-hang"
                  >
                    <span>Mua hàng và thanh toán Online</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/tra-gop"
                  >
                    <span>Mua hàng trả góp</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/huong-dan-mua-hang-tra-gop-bang-the-tin-dung-tai-cellphones"
                  >
                    <span>Mua hàng trả góp bằng thẻ tín dụng</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/chinh-sach-giao-hang"
                  >
                    <span>Chính sách giao hàng</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/tos?part=refund-policy"
                  >
                    <span>Chính sách đổi trả</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="nofollow"
                    href="https://smember.com.vn?company_id=cellphones"
                  >
                    <span>Tra điểm Smember</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/uu-dai-smember"
                  >
                    <span>Xem ưu đãi Smember</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="nofollow"
                    href="https://smember.com.vn/warranty?company_id=cellphones"
                  >
                    <span>Tra thông tin bảo hành</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="nofollow"
                    href="https://hddt.cellphones.com.vn/"
                  >
                    <span>Tra cứu hoá đơn điện tử</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/quy-dinh-ve-hoa-don-khi-mua-hang-cellphones"
                  >
                    <span>Thông tin hoá đơn mua hàng</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/bao-hanh/apple"
                  >
                    <span>Trung tâm bảo hành chính hãng</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/quy-dinh-ve-viec-sao-luu-du-lieu"
                  >
                    <span>Quy định về việc sao lưu dữ liệu</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/chinh-sach-khui-hop-apple"
                  >
                    <span>Chính sách khui hộp sản phẩm Apple</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/vat-refund"
                  >
                    <span>VAT Refund</span>{" "}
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
                </li>
              </ul>
            </div>
          </div>{" "}
          <div className="content-box">
            <p className="box-title">Các thông tin khác</p>{" "}
            <div className="box-content">
              <ul>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/dich-vu-khach-hang-doanh-nghiep"
                  >
                    <span>Khách hàng doanh nghiệp (B2B)</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/danh-sach-khuyen-mai"
                  >
                    <span>Ưu đãi thanh toán</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/tos"
                  >
                    <span>Quy chế hoạt động</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/tos?part=privacy-policy"
                  >
                    <span>Chính sách bảo mật thông tin cá nhân</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/chinh-sach-bao-hanh"
                  >
                    <span>Chính sách Bảo hành</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/lien-he-hop-tac"
                  >
                    <span>Liên hệ hợp tác kinh doanh</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="nofollow noopener"
                    href="https://tuyendung.cellphones.com.vn/"
                  >
                    <span>Tuyển dụng</span>{" "}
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
                </li>
                <li className="link">
                  <Link
                    target="_blank"
                    rel="noopener"
                    href="https://cellphones.com.vn/bieu-phi-bao-hanh-mo-rong"
                  >
                    <span>Dịch vụ bảo hành mở rộng</span>{" "}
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
                </li>
              </ul>
            </div>
          </div>{" "}
          <div className="content-box payment">
            <p className="box-title">Phương thức thanh toán</p>{" "}
            <div className="box-content">
              <ul>
                <li className="link icon-cps rounded border">
                  <Link href="https://cellphones.com.vn/sforum/apple-pay-viet-nam">
                    <Image
                      data-src="https://cdn2.cellphones.com.vn/x35,webp/media/wysiwyg/apple-pay-og.png"
                      alt="Apple Pay"
                      src="https://cdn2.cellphones.com.vn/25x/media/wysiwyg/placehoder.png"
                    />
                  </Link>
                </li>
                <li className="link icon-cps rounded border">
                  <Link href="https://cellphones.com.vn/sforum/vnpay-la-gi-cach-dang-ky-vnpay-thanh-toan-vnpay-chi-tiet">
                    <Image
                      data-src="https://cdn2.cellphones.com.vn/x35,webp/media/logo/payment/vnpay-logo.png"
                      alt="Vnpay"
                      src="https://cdn2.cellphones.com.vn/25x/media/wysiwyg/placehoder.png"
                    />
                  </Link>
                </li>
                <li className="link icon-cps rounded border">
                  <Link href="https://cellphones.com.vn/huong-dan-thanh-toan-qua-vi-momo-cellphones">
                    <Image
                      data-src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/momo_1.png"
                      alt="MoMo"
                      src="https://cdn2.cellphones.com.vn/25x/media/wysiwyg/placehoder.png"
                    />
                  </Link>
                </li>
                <li className="link icon-cps rounded border">
                  <Link href="https://cellphones.com.vn/huong-dan-mua-hang-va-thanh-toan-qua-cong-onepay">
                    <Image
                      data-src="https://cdn2.cellphones.com.vn/x35,webp/media/logo/payment/onepay-logo.png"
                      alt="Onepay"
                      src="https://cdn2.cellphones.com.vn/25x/media/wysiwyg/placehoder.png"
                    />
                  </Link>
                </li>
                <li className="link icon-cps rounded border">
                  <Link href="https://cellphones.com.vn/huong-dan-mua-hang-online">
                    <Image
                      data-src="https://cdn2.cellphones.com.vn/x35,webp/media/logo/payment/mpos-logo.png"
                      alt="Mpos"
                      src="https://cdn2.cellphones.com.vn/25x/media/wysiwyg/placehoder.png"
                    />
                  </Link>
                </li>
                <li className="link icon-cps rounded border">
                  <Link href="https://cellphones.com.vn/uu-dai-doi-tac/kredivo">
                    <Image
                      data-src="https://cdn2.cellphones.com.vn/x35,webp/media/logo/payment/kredivo-logo.png"
                      alt="Kredivo"
                      src="https://cdn2.cellphones.com.vn/25x/media/wysiwyg/placehoder.png"
                    />
                  </Link>
                </li>
                <li className="link icon-cps rounded border">
                  <Link href="https://cellphones.com.vn/sforum/huong-dan-toan-bang-zalopay-khi-mua-hang-tren-website-cellphones">
                    <Image
                      data-src="https://cdn2.cellphones.com.vn/x35,webp/media/logo/payment/zalopay-logo.png"
                      alt="Zalopay"
                      src="https://cdn2.cellphones.com.vn/25x/media/wysiwyg/placehoder.png"
                    />
                  </Link>
                </li>
                <li className="link icon-cps rounded border">
                  <Link href="https://cellphones.com.vn/huong-dan-mua-hang-online">
                    <Image
                      data-src="https://cdn2.cellphones.com.vn/x35,webp/media/logo/payment/alepay-logo.png"
                      alt="Alepay"
                      src="https://cdn2.cellphones.com.vn/25x/media/wysiwyg/placehoder.png"
                    />
                  </Link>
                </li>
                <li className="link icon-cps rounded border">
                  <Link href="https://cellphones.com.vn/huong-dan-thanh-toan-qua-cong-fundiin-tren-website-cellphones">
                    <Image
                      data-src="https://cdn2.cellphones.com.vn/x/media/wysiwyg/fundiin.png"
                      alt="Fundiin"
                      src="https://cdn2.cellphones.com.vn/25x/media/wysiwyg/placehoder.png"
                    />
                  </Link>
                </li>
              </ul>
            </div>
          </div>{" "}
          <div className="content-block cms">
            <div className="cms-group">
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/mobile/apple/iphone-air.html"
                >
                  <span>iPhone Air</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/mobile/apple/iphone-17.html"
                >
                  <span>iPhone 17</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/iphone-17-pro.html"
                >
                  <span>iPhone 17 Pro</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/iphone-17-pro-max.html"
                >
                  <span>iPhone 17 Pro Max</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/iphone-16-pro-max.html"
                >
                  <span>iPhone 16 Pro Max</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/mobile/apple/iphone-16.html"
                >
                  <span>iPhone 16</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/hang-cu/iphone.html"
                >
                  <span>iPhone cũ</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/laptop/mac/macbook-neo.html"
                >
                  <span>Macbook Neo</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/mobile.html"
                >
                  <span>Điện thoại</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/mobile/apple.html"
                >
                  <span>Điện thoại iPhone</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/mobile/xiaomi.html"
                >
                  <span>Xiaomi</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/mobile/samsung.html"
                >
                  <span>Điện thoại Samsung Galaxy</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/mobile/oppo.html"
                >
                  <span>Điện thoại OPPO</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/dien-thoai-oppo-find-x9s.html"
                >
                  <span>OPPO Find X9s</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/dien-thoai-oppo-find-x9-ultra.html"
                >
                  <span>OPPO Find X9 Ultra</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/laptop.html"
                >
                  <span>Laptop</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/laptop/acer.html"
                >
                  <span>Laptop Acer</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/laptop/dell.html"
                >
                  <span>Laptop Dell</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/laptop/hp.html"
                >
                  <span>Laptop HP</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/tivi.html"
                >
                  <span>Tivi</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/tivi/samsung.html"
                >
                  <span>Tivi Samsung</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/tivi/sony.html"
                >
                  <span>Tivi Sony</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/tivi/lg.html"
                >
                  <span>Tivi LG</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/do-gia-dung.html"
                >
                  <span>Đồ gia dụng</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/nha-thong-minh/may-hut-bui.html"
                >
                  <span>Máy hút bụi gia đình</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/may-tinh-de-ban/build-pc.html"
                >
                  <span>Build PC</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/phu-kien/camera.html"
                >
                  <span>Camera</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/tra-gop"
                >
                  <span>Trả góp</span>
                </Link>{" "}
                <span>&nbsp;|&nbsp;</span>
              </div>
              <div className="cms-item">
                <Link
                  target="_blank"
                  rel="noopener"
                  href="https://cellphones.com.vn/dien-thoai-xiaomi-17t.html"
                >
                  <span>Xiaomi 17T</span>
                </Link>
              </div>
            </div>
          </div>{" "}
          <div className="content-block">
            <p className="text-information">
              Công ty TNHH Thương Mại Tổng Hợp HTV- GPĐKKD: 0108075931 cấp tại
              Sở KH &amp; ĐT TP. Hà Nội. Địa chỉ văn phòng: 543 Đường Nguyễn
              Trãi, Phường Thanh Liệt, Thành phố Hà Nội, Việt Nam. Điện thoại:
              024.7303.0119.
            </p>{" "}
            <div className="box-certification">
              <Link
                target="_blank"
                href="http://online.gov.vn/Home/WebDetails/75641"
                rel="nofollow noopener"
                className="icon-cps icon-cps-tb"
              >
                <Image
                  data-src="https://cdn2.cellphones.com.vn/80x/media/logo/logoSaleNoti.png"
                  alt="logo Sale Noti"
                  src="https://cdn2.cellphones.com.vn/50x/media/wysiwyg/placehoder.png"
                />
              </Link>{" "}
              <Link
                target="_blank"
                rel="noopener nofollow"
                href="https://www.dmca.com/Protection/Status.aspx?ID=158f5667-cce3-4a18-b2d1-826225e6b022&amp;refurl=https://cellphones.com.vn/nha-thong-minh/may-hut-bui/robot-hut-bui.html"
                title="DMCA.com Protection Status"
                className="dmca-badge m-l-5"
              >
                <Image
                  data-src="https://images.dmca.com/Badges/dmca_copyright_protected150c.png?ID=158f5667-cce3-4a18-b2d1-826225e6b022"
                  alt="DMCA.com Protection Status"
                  height={20}
                  width={96}
                  src="https://cdn2.cellphones.com.vn/50x/media/wysiwyg/placehoder.png"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>{" "}
      <div className="modal-noti" data-v-31e6eac6="">
        <div
          id="notiModalOverlay"
          className="modal-overlay"
          style={{ display: "none" }}
          data-v-31e6eac6=""
        ></div>{" "}
        <div data-v-31e6eac6=""></div>
      </div>
    </div>
  );
}
