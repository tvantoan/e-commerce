export type Cart = {
  id: number;
  product_id: number;
  name: string;
  price: number;
  images: string[];
  quantity: number;
};

export type AddToCartRequest = {
  product_id: number;
  quantity: number;
};

export type RemoveFromCartRequest = {
  cart_item_id: number;
  quantity: number;
};
