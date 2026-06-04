export type ProvinceOption = {
  name: string;
  districts: {
    name: string;
    wards: string[];
  }[];
};

export type PaymentInfoState = {
  cart_items_ids: number[];
  province: string;
  district: string;
  ward: string;
  streetAddress: string;
  fullName: string;
  email: string;
  phone: string;
  totalPrice: number;
  totalQuantity: number;
  payment_method: string;
};

export const FAKE_LOCATIONS: ProvinceOption[] = [
  {
    name: "Hà Nội",
    districts: [
      { name: "Hoàn Kiếm", wards: ["Hàng Bài", "Tràng Tiền"] },
      { name: "Cầu Giấy", wards: ["Dịch Vọng", "Yên Hòa"] },
      { name: "Đống Đa", wards: ["Phương Mai", "Láng Hạ"] },
    ],
  },
  {
    name: "Hồ Chí Minh",
    districts: [
      { name: "Quận 1", wards: ["Bến Nghé", "Bến Thành"] },
      { name: "Quận 3", wards: ["Phường 6", "Phường 7"] },
      { name: "Thủ Đức", wards: ["Linh Trung", "Linh Chiểu"] },
    ],
  },
  {
    name: "Đà Nẵng",
    districts: [
      { name: "Hải Châu", wards: ["Hải Châu 1", "Hải Châu 2"] },
      { name: "Thanh Khê", wards: ["Thanh Khê Đông", "Thanh Khê Tây"] },
      { name: "Sơn Trà", wards: ["Phước Mỹ", "An Hải Bắc"] },
    ],
  },
];
