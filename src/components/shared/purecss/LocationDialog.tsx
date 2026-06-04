"use client";

import { useStore } from "@/stores/store";

export default function LocationDialog() {
  const activeDialog = useStore((state) => state.activeDialog);
  const closeDialog = useStore((state) => state.closeDialog);
  if (activeDialog === "locations") {
    return (
      <div
        id="teleport-modal"
        className="teleport-modal teleport-modal-change-province"
        style={{ justifyContent: "center", zIndex: "1001" }}
        onClick={() => closeDialog()}
      >
        <div
          id="change-province"
          className="teleport-modal_main center"
          style={{ maxWidth: "400px", maxHeight: "500px" }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="teleport-modal_sticky">
            <header className="change-province-header">
              <div id="inputSearchProvince" className="control has-icons-left">
                <input
                  type="text"
                  placeholder="Nhập tên tỉnh thành"
                  className="input"
                />{" "}
                <span className="icon is-small is-left">
                  <div>
                    <svg
                      height={15}
                      aria-hidden="true"
                      focusable="false"
                      data-prefix="fas"
                      data-icon="search"
                      role="img"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 512 512"
                      className="svg-inline--fa fa-search"
                    >
                      <path
                        fill="currentColor"
                        d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z"
                        className=""
                      ></path>
                    </svg>
                  </div>
                </span>
              </div>{" "}
              <button
                aria-label="close"
                className="button modal__button"
                onClick={() => closeDialog()}
              >
                Đóng ×
              </button>
            </header>
          </div>{" "}
          <div className="teleport-modal_content">
            {" "}
            <div className="rounded-lg">
              <aside className="menu">
                <p className="menu-label">
                  Vui lòng chọn tỉnh, thành phố để biết chính xác giá, khuyến
                  mãi và tồn kho
                </p>{" "}
                <ul className="menu-list">
                  <li>
                    <a className="modal__button">Hồ Chí Minh</a>
                  </li>{" "}
                  <li>
                    <a className="modal__button">
                      Hà Nội
                      <div className="icon">
                        <svg
                          height={15}
                          aria-hidden="true"
                          focusable="false"
                          data-prefix="fas"
                          data-icon="check-circle"
                          role="img"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 512 512"
                          className="svg-inline--fa fa-check-circle"
                        >
                          <path
                            fill="currentColor"
                            d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"
                            className=""
                          ></path>
                        </svg>
                      </div>
                    </a>
                  </li>{" "}
                  <li data-province-id="1">
                    <a className="modal__button">An Giang</a>
                  </li>
                  <li data-province-id="2">
                    <a className="modal__button">Bà Rịa - Vũng Tàu</a>
                  </li>
                  <li data-province-id="3">
                    <a className="modal__button">Bạc Liêu</a>
                  </li>
                  <li data-province-id="5">
                    <a className="modal__button">Bắc Giang</a>
                  </li>
                  <li data-province-id="6">
                    <a className="modal__button">Bắc Ninh</a>
                  </li>
                  <li data-province-id="7">
                    <a className="modal__button">Bến Tre</a>
                  </li>
                  <li data-province-id="8">
                    <a className="modal__button">Bình Dương</a>
                  </li>
                  <li data-province-id="9">
                    <a className="modal__button">Bình Định</a>
                  </li>
                  <li data-province-id="10">
                    <a className="modal__button">Bình Phước</a>
                  </li>
                  <li data-province-id="11">
                    <a className="modal__button">Bình Thuận</a>
                  </li>
                  <li data-province-id="12">
                    <a className="modal__button">Cà Mau</a>
                  </li>
                  <li data-province-id="14">
                    <a className="modal__button">Cần Thơ</a>
                  </li>
                  <li data-province-id="15">
                    <a className="modal__button">Đà Nẵng</a>
                  </li>
                  <li data-province-id="16">
                    <a className="modal__button">Đắk Lắk</a>
                  </li>
                  <li data-province-id="19">
                    <a className="modal__button">Đồng Nai</a>
                  </li>
                  <li data-province-id="20">
                    <a className="modal__button">Đồng Tháp</a>
                  </li>
                  <li data-province-id="21">
                    <a className="modal__button">Gia Lai</a>
                  </li>
                  <li data-province-id="23">
                    <a className="modal__button">Hà Nam</a>
                  </li>
                  <li data-province-id="25">
                    <a className="modal__button">Hà Tĩnh</a>
                  </li>
                  <li data-province-id="26">
                    <a className="modal__button">Hải Dương</a>
                  </li>
                  <li data-province-id="27">
                    <a className="modal__button">Hải Phòng</a>
                  </li>
                  <li data-province-id="29">
                    <a className="modal__button">Hòa Bình</a>
                  </li>
                  <li data-province-id="31">
                    <a className="modal__button">Hưng Yên</a>
                  </li>
                  <li data-province-id="32">
                    <a className="modal__button">Khánh Hòa</a>
                  </li>
                  <li data-province-id="33">
                    <a className="modal__button">Kiên Giang</a>
                  </li>
                  <li data-province-id="36">
                    <a className="modal__button">Lạng Sơn</a>
                  </li>
                  <li data-province-id="38">
                    <a className="modal__button">Lâm Đồng</a>
                  </li>
                  <li data-province-id="39">
                    <a className="modal__button">Long An</a>
                  </li>
                  <li data-province-id="40">
                    <a className="modal__button">Nam Định</a>
                  </li>
                  <li data-province-id="41">
                    <a className="modal__button">Nghệ An</a>
                  </li>
                  <li data-province-id="42">
                    <a className="modal__button">Ninh Bình</a>
                  </li>
                  <li data-province-id="43">
                    <a className="modal__button">Ninh Thuận</a>
                  </li>
                  <li data-province-id="44">
                    <a className="modal__button">Phú Thọ</a>
                  </li>
                  <li data-province-id="46">
                    <a className="modal__button">Quảng Bình</a>
                  </li>
                  <li data-province-id="48">
                    <a className="modal__button">Quảng Ngãi</a>
                  </li>
                  <li data-province-id="49">
                    <a className="modal__button">Quảng Ninh</a>
                  </li>
                  <li data-province-id="51">
                    <a className="modal__button">Sóc Trăng</a>
                  </li>
                  <li data-province-id="53">
                    <a className="modal__button">Tây Ninh</a>
                  </li>
                  <li data-province-id="54">
                    <a className="modal__button">Thái Bình</a>
                  </li>
                  <li data-province-id="55">
                    <a className="modal__button">Thái Nguyên</a>
                  </li>
                  <li data-province-id="56">
                    <a className="modal__button">Thanh Hóa</a>
                  </li>
                  <li data-province-id="57">
                    <a className="modal__button">Thừa Thiên - Huế</a>
                  </li>
                  <li data-province-id="58">
                    <a className="modal__button">Tiền Giang</a>
                  </li>
                  <li data-province-id="59">
                    <a className="modal__button">Trà Vinh</a>
                  </li>
                  <li data-province-id="61">
                    <a className="modal__button">Vĩnh Long</a>
                  </li>
                  <li data-province-id="62">
                    <a className="modal__button">Vĩnh Phúc</a>
                  </li>
                </ul>
              </aside>
            </div>
          </div>{" "}
          <div className="teleport-modal_footer"></div>
        </div>
      </div>
    );
  }
}
