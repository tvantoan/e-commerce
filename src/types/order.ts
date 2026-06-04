export type CreateOrderResponse = {
  order_id: number;
  message: string;
};

export type CreateOrderRequest = {
  cart_items_ids: number[];
  address: string;
  phone: string;
  payment_method: string;
};

export type GenerateUrlResponse = {
  url: string;
};
