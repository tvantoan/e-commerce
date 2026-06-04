"use client";
import { useStore } from "@/stores/store";
import Image from "next/image";
import Link from "next/link";
export default function Notifications() {
  const closeDialog = useStore((state) => state.closeDialog);
  return (
    <>
      {/* <div
        id="clearHeader"
        className="clear"
        style={{ paddingTop: "98px" }}
      ></div>
      <div data-v-297f568c="" className="user-location"></div>
      <div
        id="menuOverlay"
        className="header-overlay"
        style={{ top: "98px" }}
      ></div>
      <div id="modalLogin" className="modal">
        <div className="modal-background"></div>{" "}
        <div className="modal-content modal-login">
          <div className="title is-flex is-justify-content-center is-align-items-center">
            <span> Smember</span>{" "}
            <Image
              src="https://cdn2.cellphones.com.vn/insecure/rs:fill:0:80/q:90/plain/https://cellphones.com.vn/media/wysiwyg/chibi2.png"
              width={46}
              height={80}
              alt="cps-smember-icon"
            />
          </div>{" "}
          <div className="text">
            <p>Vui lòng đăng nhập tài khoản Smember để .</p>
          </div>{" "}
          <div className="group-login-btn">
            <Link href="https://smember.com.vn/" className="register-btn">
              Đăng ký
            </Link>{" "}
            <Link href="https://smember.com.vn/" className="login-btn">
              Đăng nhập
            </Link>
          </div>{" "}
          <button
            aria-label="close"
            className="modal-close is-medium modal__button"
          ></button>
        </div>
      </div> */}
      <div className="modal-noti bannerTopHead" data-v-064d648a="">
        <div
          id="modalNotiOverlay"
          className="modal-overlay"
          style={{ top: "98px" }}
          data-v-064d648a=""
          onClick={() => closeDialog()}
        ></div>{" "}
        <div
          id="modalNotiMain"
          data-v-064d648a=""
          className="modal-main"
          style={{ top: "72px" }}
        >
          <div data-v-064d648a="" className="modal-main__wrapper">
            <div data-v-691c69d9="" data-v-064d648a="" className="noti">
              <div data-v-691c69d9="" className="noti-head">
                <Link data-v-691c69d9="" href="https://smember.com.vn/">
                  <div data-v-691c69d9="">
                    <Image
                      width={36}
                      height={36}
                      data-v-691c69d9=""
                      src="https://static-product.cellphones.com.vn/img/smember.ab0728d.svg"
                      alt="smember"
                      loading="lazy"
                    />{" "}
                    <span data-v-691c69d9=""> Truy cập Smember</span>
                  </div>{" "}
                  <svg
                    data-v-691c69d9=""
                    width={7}
                    height={13}
                    viewBox="0 0 7 13"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      data-v-691c69d9=""
                      d="M6.49944 6.51851C6.49982 6.71322 6.432 6.90192 6.30777 7.05184L2.1411 12.0518C1.84655 12.4062 1.32048 12.4547 0.966102 12.1602C0.611719 11.8656 0.563216 11.3396 0.857768 10.9852L4.5911 6.51851L0.991102 2.05184C0.851293 1.87968 0.785877 1.65889 0.809339 1.43836C0.8328 1.21782 0.943202 1.01574 1.1161 0.876843C1.28932 0.722565 1.519 0.647464 1.7499 0.669605C1.9808 0.691747 2.19203 0.809126 2.33277 0.993509L6.35777 5.99351C6.46237 6.14775 6.51224 6.33259 6.49944 6.51851Z"
                      fill="#D70018"
                    ></path>
                  </svg>
                </Link>
              </div>{" "}
              <div data-v-691c69d9="" className="noti-body">
                <div data-v-691c69d9="" className="noti-body__title">
                  <span data-v-691c69d9="">Thông báo</span>{" "}
                  <div data-v-691c69d9="">
                    <div data-v-691c69d9="">
                      <span data-v-691c69d9="">
                        {" "}
                        Bạn đã đọc tất cả thông báo
                      </span>{" "}
                      <svg
                        data-v-691c69d9=""
                        width={16}
                        height={16}
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          data-v-691c69d9=""
                          d="M11.0794 4.13995C10.94 4.02959 10.7623 3.97949 10.5857 4.00077C10.4092 4.02205 10.2485 4.11296 10.1394 4.25329L5.47269 10.2533L3.18602 7.46662C3.03998 7.27222 2.79969 7.17274 2.55898 7.20704C2.31827 7.24133 2.11531 7.40395 2.02937 7.6314C1.94343 7.85885 1.98813 8.11505 2.14602 8.29995L4.92602 11.7533C5.05311 11.9099 5.2443 12.0006 5.44602 12C5.6605 12.0095 5.86646 11.9152 5.99936 11.7466L11.2194 5.07995C11.3269 4.93724 11.3726 4.75735 11.3463 4.58063C11.3199 4.4039 11.2238 4.24514 11.0794 4.13995Z"
                          fill="#229A16"
                        ></path>{" "}
                        <path
                          data-v-691c69d9=""
                          d="M14.4139 4.13995C14.2745 4.02959 14.0968 3.97949 13.9203 4.00077C13.7438 4.02205 13.5831 4.11296 13.4739 4.25329L8.80721 10.2533L8.40055 9.75329L7.56055 10.8333L8.29388 11.7466C8.42097 11.9033 8.61215 11.994 8.81388 11.9933C9.01673 11.9923 9.20812 11.8991 9.33388 11.74L14.5539 5.07329C14.6593 4.93102 14.7037 4.75267 14.6775 4.57758C14.6512 4.40249 14.5564 4.24504 14.4139 4.13995Z"
                          fill="#229A16"
                        ></path>{" "}
                        <path
                          data-v-691c69d9=""
                          d="M5.8059 8.70668L6.6659 7.62668L6.53256 7.46668C6.42621 7.31933 6.26431 7.22179 6.08435 7.19661C5.90438 7.17144 5.72193 7.22083 5.57923 7.33334C5.44091 7.44446 5.35259 7.60613 5.33382 7.78256C5.31505 7.95898 5.36738 8.13562 5.47923 8.27334L5.8059 8.70668Z"
                          fill="#229A16"
                        ></path>
                      </svg>
                    </div>
                  </div>
                </div>{" "}
                <div data-v-691c69d9="" className="noti-body__filter">
                  <button data-v-691c69d9="" className="active">
                    Tất cả
                  </button>{" "}
                  <button data-v-691c69d9="" className="">
                    Đơn hàng
                  </button>
                </div>{" "}
                <div data-v-691c69d9="" className="noti-body__list">
                  <div data-v-691c69d9="" className="noti-list">
                    <div data-v-691c69d9="" className="noti-content">
                      <div data-v-691c69d9="">
                        <div data-v-691c69d9="" className="noti-content__icon">
                          <Image
                            width={35}
                            height={35}
                            data-v-691c69d9=""
                            src="https://static-product.cellphones.com.vn/img/order_update_status_5.98f3dc6.svg"
                            alt="icon"
                            loading="lazy"
                          />
                        </div>{" "}
                        <div
                          data-v-691c69d9=""
                          className="noti-content__content"
                        >
                          <div
                            data-v-691c69d9=""
                            className="noti-content__content--wrapper hide"
                          >
                            <div data-v-691c69d9="">
                              Đơn hàng <strong>00056S2502000262</strong> vừa
                              được giao thành công. Cảm ơn bạn đã đặt hàng tại
                              CellphoneS.
                            </div>
                          </div>{" "}
                          <div data-v-691c69d9="" className="action">
                            <span data-v-691c69d9="" className="time">
                              1 năm trước
                            </span>{" "}
                            <button data-v-691c69d9="" type="button">
                              Xem chi tiết
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>{" "}
                    <div data-v-691c69d9="" className="noti-message">
                      <span data-v-691c69d9="">
                        Không còn thông báo nào nữa ạ!
                      </span>
                    </div>
                  </div>
                </div>{" "}
                <div
                  data-v-691c69d9=""
                  className="noti-body__loading"
                  style={{ display: "none" }}
                >
                  {/* <Image
                    data-v-691c69d9=""
                    src="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBzdHlsZT0ibWFyZ2luOiBhdXRvOyBiYWNrZ3JvdW5kOiBub25lOyBkaXNwbGF5OiBibG9jazsgc2hhcGUtcmVuZGVyaW5nOiBhdXRvOyIgd2lkdGg9IjIwMHB4IiBoZWlnaHQ9IjIwMHB4IiB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiPgo8Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiBmaWxsPSJub25lIiBzdHJva2U9IiNkNzAwMTgiIHN0cm9rZS13aWR0aD0iMTAiIHI9IjM5IiBzdHJva2UtZGFzaGFycmF5PSIxODMuNzgzMTcwMjM1MDAyOSA2My4yNjEwNTY3NDUwMDA5NjQiPgogIDxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0icm90YXRlIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgZHVyPSIxcyIgdmFsdWVzPSIwIDUwIDUwOzM2MCA1MCA1MCIga2V5VGltZXM9IjA7MSI+PC9hbmltYXRlVHJhbnNmb3JtPgo8L2NpcmNsZT4KPCEtLSBbbGRpb10gZ2VuZXJhdGVkIGJ5IGh0dHBzOi8vbG9hZGluZy5pby8gLS0+PC9zdmc+"
                    alt="loading"
                    loading="lazy"
                  /> */}
                </div>
              </div>{" "}
              <div data-v-691c69d9="" className="noti-bottom">
                <button data-v-691c69d9="" onClick={() => closeDialog()}>
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
