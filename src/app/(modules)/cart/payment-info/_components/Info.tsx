"use client";
import { getUserInfo } from "@/apis/client/auth";
import { getCartItems } from "@/apis/client/cart";
import { Cart } from "@/types/cart";
import { useStore } from "@/stores/store";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { PaymentInfoState, ProvinceOption } from "../payment-info.constants";
import { UserInfoResponse } from "@/types/user";

export default function Info({
  paymentInfo,
  cartItems,
  setPaymentInfoAction,
  locations,
}: {
  paymentInfo: PaymentInfoState;
  cartItems: Cart[];
  setPaymentInfoAction: Dispatch<SetStateAction<PaymentInfoState>>;
  locations: ProvinceOption[];
}) {
  const [showAll, setShowAll] = useState(false);
  const [user, setUser] = useState<UserInfoResponse | null>(null);

  // 1. Fetch thông tin user đăng nhập
  useEffect(() => {
    async function fetchUserInfo() {
      const userInfo = await getUserInfo();
      setUser(userInfo);
    }
    fetchUserInfo();
  }, []); // Chỉ chạy 1 lần duy nhất khi component mount

  // 2. Tự động điền fullName và email từ User vào Form (chỉ điền khi Form đang rỗng)
  useEffect(() => {
    if (user) {
      setPaymentInfoAction((prev) => ({
        ...prev,
        fullName: prev.fullName || user.full_name || "",
        email: prev.email || user.email || "",
      }));
    }
  }, [user, setPaymentInfoAction]);

  // 3. Tìm tỉnh/thành phố hiện tại dựa trên State (nếu chưa chọn thì mặc định là undefined)
  const selectedProvince = locations.find(
    (province) => province.name === paymentInfo.province,
  );

  const selectedDistrict = selectedProvince?.districts.find(
    (district) => district.name === paymentInfo.district,
  );

  // Hàm cập nhật các ô input text thông thường (fullName, phone, streetAddress...)
  const updateField = <K extends keyof PaymentInfoState>(
    field: K,
    value: PaymentInfoState[K],
  ) => {
    setPaymentInfoAction((current) => ({
      ...current,
      [field]: value,
    }));
  };

  // Xử lý khi thay đổi Tỉnh / Thành Phố -> Reset lại Huyện và Xã tương ứng
  const handleProvinceChange = (provinceName: string) => {
    const nextProvince = locations.find(
      (province) => province.name === provinceName,
    );
    if (!nextProvince) return;

    const nextDistrict = nextProvince.districts[0];
    const nextWard = nextDistrict?.wards[0] || "";

    setPaymentInfoAction((current) => ({
      ...current,
      province: nextProvince.name,
      district: nextDistrict?.name || "",
      ward: nextWard,
    }));
  };

  // Xử lý khi thay đổi Quận / Huyện -> Reset lại Xã tương ứng
  const handleDistrictChange = (districtName: string) => {
    if (!selectedProvince) return;

    const nextDistrict = selectedProvince.districts.find(
      (district) => district.name === districtName,
    );
    if (!nextDistrict) return;

    setPaymentInfoAction((current) => ({
      ...current,
      district: nextDistrict.name,
      ward: nextDistrict.wards[0] || "",
    }));
  };

  return (
    <>
      <div data-v-1c31d12e="" data-v-e0eaf940="" className="view-list">
        <div data-v-1c31d12e="" className="view-list__wrapper">
          {cartItems.map((item) => (
            <div
              data-v-1c31d12e=""
              className={`item ${showAll ? "item--show" : ""}`}
              key={item.id}
            >
              <Image
                width={85}
                height={85}
                data-v-1c31d12e=""
                src={item.images[0]}
                alt={item.name}
                loading="lazy"
                className="item__img"
              />{" "}
              <div data-v-1c31d12e="" className="item__info">
                <p data-v-1c31d12e="" className="item__name">
                  {item.name}
                </p>{" "}
                <div data-v-1c31d12e="" className="item__price">
                  <div data-v-1c31d12e="">
                    <div data-v-1c31d12e="" className="block-box-price">
                      <span className="title-price" style={{ display: "none" }}>
                        :
                      </span>{" "}
                      <div className="box-info__box-price">
                        <p className="product__price--show">
                          {item.price.toLocaleString()}đ
                        </p>{" "}
                        <p className="product__price--through">
                          {item.price.toLocaleString()}đ
                        </p>{" "}
                      </div>
                    </div>
                  </div>{" "}
                  <p data-v-1c31d12e="">
                    Số lượng:
                    <span data-v-1c31d12e="" className="text-danger">
                      {item.quantity}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div data-v-647561b1="" className="view-list__title">
          <button data-v-647561b1="" onClick={() => setShowAll(!showAll)}>
            {showAll ? "Thu gọn" : `Xem tất cả (${cartItems.length})`}
            <svg
              data-v-647561b1=""
              aria-hidden="true"
              focusable="false"
              data-prefix="fas"
              data-icon="angle-down"
              role="img"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 320 512"
              className="svg-inline--fa fa-angle-down fa-w-10"
            >
              <path
                data-v-647561b1=""
                fill="currentColor"
                d="M143 352.3L7 216.3c-9.4-9.4-9.4-24.6 0-33.9l22.6-22.6c9.4-9.4 24.6-9.4 33.9 0l96.4 96.4 96.4-96.4c9.4-9.4 24.6-9.4 33.9 0l22.6 22.6c9.4 9.4 9.4 24.6 0 33.9l-136 136c-9.2 9.4-24.4 9.4-33.8 0z"
                className=""
              ></path>
            </svg>
          </button>
        </div>
      </div>{" "}
      <div data-v-7c33153a="" data-v-e0eaf940="" className="block-customer">
        <p data-v-7c33153a="">Thông tin khách hàng</p>{" "}
        <div data-v-7c33153a="" className="block-customer__wrapper">
          <div data-v-7c33153a="" className="block-customer__main">
            <div data-v-7c33153a="" className="customer-input__1">
              <div data-v-7c33153a="" className="customer-name">
                <p data-v-7c33153a="">{user?.full_name || ""}</p>{" "}
                <span
                  data-v-04f8aa41=""
                  data-v-7c33153a=""
                  className="level"
                  style={{
                    color: "rgb(231, 55, 183)",
                    border: "1px solid rgb(231, 55, 183)",
                    whiteSpace: "nowrap",
                  }}
                >
                  S-NULL
                </span>
              </div>{" "}
              <p data-v-7c33153a="" className="customer-phone">
                {/* {user.phone} */}
              </p>
            </div>{" "}
            <div data-v-7c33153a="" className="customer-input__2">
              <div data-v-1beb6092="" data-v-7c33153a="" className="box-input">
                <input
                  data-v-1beb6092=""
                  type="email"
                  placeholder="Email"
                  maxLength={100}
                  autoComplete="off"
                  className="box-input__main"
                  // value={paymentInfo.email}
                  // onChange={(e) => updateField("email", e.target.value)}
                />{" "}
                <label data-v-1beb6092="">EMAIL</label>{" "}
                <div data-v-1beb6092="" className="box-input__line"></div>
              </div>{" "}
              <br />{" "}
              <span data-v-7c33153a="">
                (*) Hóa đơn VAT sẽ được gửi qua email này
              </span>
            </div>
          </div>{" "}
          <div data-v-7c33153a="" className="block-customer__bottom">
            <div data-v-7c33153a="" className="bottom__item">
              <input
                data-v-7c33153a=""
                type="checkbox"
                name="emailPromo"
                id="emailPromo"
                // checked={paymentInfo.receivePromotions}
                // onChange={(e) =>
                //   updateField("receivePromotions", e.target.checked)
                // }
              />{" "}
              <label data-v-7c33153a="" htmlFor="emailPromo">
                Nhận email thông báo và ưu đãi từ CellphoneS
              </label>
            </div>
          </div>
        </div>
      </div>{" "}
      <div data-v-5ce7e51d="" data-v-e0eaf940="" className="block-payment-info">
        <p data-v-5ce7e51d="" className="block-payment-info__title">
          Thông tin nhận hàng
        </p>{" "}
        <div data-v-5ce7e51d="" className="block-payment-info__main">
          {/* <div data-v-5ce7e51d="" className="payment-info-method">
            <div data-v-5ce7e51d="">
              <input
                data-v-5ce7e51d=""
                id="payment-info-method-pickup"
                value="pickup"
                type="radio"
              />{" "}
              <label data-v-5ce7e51d="" className="mb-0">
                Nhận tại cửa hàng
              </label>
            </div>{" "}
            <div data-v-5ce7e51d="">
              <input
                data-v-5ce7e51d=""
                id="payment-info-method-shipping"
                value="shipping"
                type="radio"
              />{" "}
              <label data-v-5ce7e51d="" className="mb-0">
                Giao hàng tận nơi
              </label>
            </div>
          </div>{" "} */}
          <div data-v-5ce7e51d="" className="payment-info-main">
            <div data-v-5ce7e51d="" className="payment-info-wrapper">
              <div
                data-v-a692501a=""
                data-v-5ce7e51d=""
                className="shipping-pre-wrapper"
              >
                <div data-v-a692501a="" className="field-group">
                  <div
                    data-v-1beb6092=""
                    data-v-a692501a=""
                    className="box-input"
                  >
                    <input
                      data-v-1beb6092=""
                      type="text"
                      placeholder="Họ tên người nhận"
                      maxLength={1000}
                      autoComplete="off"
                      className="box-input__main"
                      // value={paymentInfo.recipientName}
                      // onChange={(e) =>
                      //   updateField("recipientName", e.target.value)
                      // }
                    />{" "}
                    <label data-v-1beb6092="">TÊN NGƯỜI NHẬN</label>{" "}
                    <div data-v-1beb6092="" className="box-input__line"></div>
                  </div>{" "}
                  <div
                    data-v-1beb6092=""
                    data-v-a692501a=""
                    className="box-input"
                  >
                    <input
                      data-v-1beb6092=""
                      type="text"
                      placeholder="Số điện thoại người nhận"
                      maxLength={10}
                      autoComplete="off"
                      className="box-input__main"
                      value={paymentInfo.phone}
                      onChange={(e) =>
                        updateField("phone", e.target.value.slice(0, 10))
                      }
                    />{" "}
                    <label data-v-1beb6092="">SĐT NGƯỜI NHẬN</label>{" "}
                    <div data-v-1beb6092="" className="box-input__line"></div>
                  </div>
                </div>{" "}
                <div data-v-a692501a="" className="field-wrapper">
                  <div data-v-a692501a="" className="field-group-wrapper">
                    <div
                      data-v-a692501a=""
                      className="field-group-wrapper__child-1"
                    >
                      <div
                        data-v-047571b3=""
                        data-v-a692501a=""
                        className={`box-input ${
                          paymentInfo.province ? "box-input--hasvalue" : ""
                        }`}
                      >
                        <select
                          data-v-047571b3=""
                          autoComplete="off"
                          className="box-input__main"
                          value={paymentInfo.province}
                          onChange={(e) => handleProvinceChange(e.target.value)}
                        >
                          <option value="">Chọn tỉnh/thành phố</option>
                          {locations.map((province) => (
                            <option key={province.name} value={province.name}>
                              {province.name}
                            </option>
                          ))}
                        </select>{" "}
                        <label data-v-047571b3="">TỈNH / THÀNH PHỐ</label>{" "}
                        <div
                          data-v-047571b3=""
                          className="box-input__line"
                        ></div>{" "}
                        <div data-v-047571b3="" className="box-input__arrow">
                          {/* <svg
                            data-v-047571b3=""
                            width={16}
                            height={16}
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="icon"
                          >
                            <path
                              data-v-047571b3=""
                              d="M8.00004 10.6668C7.84427 10.6671 7.69331 10.6128 7.57337 10.5135L3.57337 7.18012C3.28986 6.94448 3.25106 6.52362 3.4867 6.24012C3.72234 5.95661 4.1432 5.91781 4.4267 6.15345L8.00004 9.14012L11.5734 6.26012C11.7111 6.14827 11.8877 6.09594 12.0642 6.11471C12.2406 6.13348 12.4023 6.2218 12.5134 6.36012C12.6368 6.49869 12.6969 6.68244 12.6792 6.86716C12.6614 7.05188 12.5675 7.22086 12.42 7.33345L8.42004 10.5535C8.29665 10.6371 8.14877 10.677 8.00004 10.6668Z"
                              fill="#717171"
                            ></path>
                          </svg> */}
                        </div>
                      </div>
                    </div>{" "}
                    <div
                      data-v-a692501a=""
                      className="field-group-wrapper__child-2"
                    >
                      <div
                        data-v-047571b3=""
                        data-v-a692501a=""
                        className={`box-input ${
                          paymentInfo.district ? "box-input--hasvalue" : ""
                        }`}
                      >
                        <select
                          data-v-047571b3=""
                          autoComplete="off"
                          className="box-input__main"
                          value={paymentInfo.district}
                          onChange={(e) => handleDistrictChange(e.target.value)}
                        >
                          <option value="">Chọn quận/huyện</option>
                          {selectedProvince.districts.map((district) => (
                            <option key={district.name} value={district.name}>
                              {district.name}
                            </option>
                          ))}
                        </select>{" "}
                        <label data-v-047571b3="">QUẬN / HUYỆN</label>{" "}
                        <div
                          data-v-047571b3=""
                          className="box-input__line"
                        ></div>{" "}
                        <div data-v-047571b3="" className="box-input__arrow">
                          {/* <svg
                            data-v-047571b3=""
                            width={16}
                            height={16}
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="icon"
                          >
                            <path
                              data-v-047571b3=""
                              d="M8.00004 10.6668C7.84427 10.6671 7.69331 10.6128 7.57337 10.5135L3.57337 7.18012C3.28986 6.94448 3.25106 6.52362 3.4867 6.24012C3.72234 5.95661 4.1432 5.91781 4.4267 6.15345L8.00004 9.14012L11.5734 6.26012C11.7111 6.14827 11.8877 6.09594 12.0642 6.11471C12.2406 6.13348 12.4023 6.2218 12.5134 6.36012C12.6368 6.49869 12.6969 6.68244 12.6792 6.86716C12.6614 7.05188 12.5675 7.22086 12.42 7.33345L8.42004 10.5535C8.29665 10.6371 8.14877 10.677 8.00004 10.6668Z"
                              fill="#717171"
                            ></path>
                          </svg> */}
                        </div>
                      </div>{" "}
                      <div
                        data-v-047571b3=""
                        data-v-a692501a=""
                        className={`box-input ${
                          paymentInfo.ward ? "box-input--hasvalue" : ""
                        }`}
                      >
                        <select
                          data-v-047571b3=""
                          autoComplete="off"
                          className="box-input__main"
                          value={paymentInfo.ward}
                          onChange={(e) => updateField("ward", e.target.value)}
                        >
                          <option value="">Chọn phường/xã</option>
                          {selectedDistrict.wards.map((ward) => (
                            <option key={ward} value={ward}>
                              {ward}
                            </option>
                          ))}
                        </select>{" "}
                        <label data-v-047571b3="">PHƯỜNG / XÃ</label>{" "}
                        <div
                          data-v-047571b3=""
                          className="box-input__line"
                        ></div>{" "}
                        <div data-v-047571b3="" className="box-input__arrow">
                          {/* <svg
                            data-v-047571b3=""
                            width={16}
                            height={16}
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="icon"
                          >
                            <path
                              data-v-047571b3=""
                              d="M8.00004 10.6668C7.84427 10.6671 7.69331 10.6128 7.57337 10.5135L3.57337 7.18012C3.28986 6.94448 3.25106 6.52362 3.4867 6.24012C3.72234 5.95661 4.1432 5.91781 4.4267 6.15345L8.00004 9.14012L11.5734 6.26012C11.7111 6.14827 11.8877 6.09594 12.0642 6.11471C12.2406 6.13348 12.4023 6.2218 12.5134 6.36012C12.6368 6.49869 12.6969 6.68244 12.6792 6.86716C12.6614 7.05188 12.5675 7.22086 12.42 7.33345L8.42004 10.5535C8.29665 10.6371 8.14877 10.677 8.00004 10.6668Z"
                              fill="#717171"
                            ></path>
                          </svg> */}
                        </div>
                      </div>
                    </div>
                  </div>{" "}
                  <div
                    data-v-15d958ce=""
                    data-v-a692501a=""
                    className={`box-input ${
                      paymentInfo.streetAddress ? "box-input--hasvalue" : ""
                    }`}
                  >
                    <input
                      data-v-15d958ce=""
                      type="text"
                      placeholder="Số nhà, tên đường (Vui lòng chọn quận/huyện và phường/xã trước)"
                      autoComplete="off"
                      className="box-input__main"
                      value={paymentInfo.streetAddress}
                      onChange={(e) =>
                        updateField("streetAddress", e.target.value)
                      }
                    />{" "}
                    <div data-v-15d958ce="" className="box-input__line"></div>{" "}
                    <div data-v-15d958ce="" className="box-input__arrow">
                      <svg
                        data-v-15d958ce=""
                        width={16}
                        height={16}
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="icon"
                      >
                        <path
                          data-v-15d958ce=""
                          d="M8.00004 10.6668C7.84427 10.6671 7.69331 10.6128 7.57337 10.5135L3.57337 7.18012C3.28986 6.94448 3.25106 6.52362 3.4867 6.24012C3.72234 5.95661 4.1432 5.91781 4.4267 6.15345L8.00004 9.14012L11.5734 6.26012C11.7111 6.14827 11.8877 6.09594 12.0642 6.11471C12.2406 6.13348 12.4023 6.2218 12.5134 6.36012C12.6368 6.49869 12.6969 6.68244 12.6792 6.86716C12.6614 7.05188 12.5675 7.22086 12.42 7.33345L8.42004 10.5535C8.29665 10.6371 8.14877 10.677 8.00004 10.6668Z"
                          fill="#717171"
                        ></path>
                      </svg>
                    </div>
                  </div>{" "}
                  <div data-v-a692501a="" className="field-bottom_wrapper">
                    <div
                      data-v-a692501a=""
                      className="field-button-save_address"
                    >
                      <div
                        data-v-a692501a=""
                        className="custom-control custom-checkbox"
                      >
                        <input
                          type="checkbox"
                          className="custom-control-input"
                          value="true"
                          id="__BVID__377"
                        />
                        <label
                          className="custom-control-label"
                          htmlFor="__BVID__377"
                        ></label>
                      </div>{" "}
                      <span data-v-a692501a="">
                        Lưu địa chỉ cho lần mua kế tiếp
                      </span>
                    </div>
                  </div>
                </div>{" "}
                <div
                  data-v-1beb6092=""
                  data-v-a692501a=""
                  className="box-input"
                >
                  <input
                    data-v-1beb6092=""
                    type="text"
                    placeholder="Ghi chú khác (nếu có)"
                    maxLength={255}
                    autoComplete="off"
                    className="box-input__main"
                    // value={paymentInfo.note}
                    // onChange={(e) => updateField("note", e.target.value)}
                  />{" "}
                  <label data-v-1beb6092="">GHI CHÚ</label>{" "}
                  <div data-v-1beb6092="" className="box-input__line"></div>
                </div>
              </div>
            </div>
          </div>
        </div>{" "}
        <div
          data-v-5ce7e51d=""
          className="block-payment-info__main"
          style={{
            marginTop: "20px",
            marginBottom: "20px",
            backgroundColor: "rgb(255, 255, 255)",
          }}
        >
          <div data-v-1c7cd350="" data-v-5ce7e51d="" className="vat-info">
            <div data-v-1c7cd350="" className="block-payment__checkvat">
              <div data-v-1c7cd350="" className="checkvat__checkbox">
                <div data-v-1c7cd350="" className="checkvat-confirm">
                  <p data-v-1c7cd350="">
                    Quý khách có muốn xuất hóa đơn công ty không?
                  </p>{" "}
                  <div data-v-1c7cd350="">
                    <div data-v-1c7cd350="">
                      <input
                        data-v-1c7cd350=""
                        id="VAT-Yes"
                        type="radio"
                        name="VAT"
                        value="true"
                        // checked={paymentInfo.vatInvoice}
                        // onChange={() => updateField("vatInvoice", true)}
                      />{" "}
                      <label data-v-1c7cd350="" htmlFor="VAT-Yes">
                        Có
                      </label>
                    </div>{" "}
                    <div data-v-1c7cd350="">
                      <input
                        data-v-1c7cd350=""
                        id="VAT-No"
                        type="radio"
                        name="VAT"
                        value="false"
                        // checked={!paymentInfo.vatInvoice}
                        // onChange={() => updateField("vatInvoice", false)}
                      />{" "}
                      <label data-v-1c7cd350="" htmlFor="VAT-No">
                        Không
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>{" "}
        <div
          data-v-5ce7e51d=""
          style={{
            marginTop: "20px",
            marginBottom: "50px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        ></div>
      </div>
    </>
  );
}
