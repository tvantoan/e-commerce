import { clientDelete, clientGet, clientPost } from "@/lib/client";
import { AddToCartRequest, Cart, RemoveFromCartRequest } from "@/types/cart";

export const getCartItems = async () => {
  return await clientGet<Cart[]>("/carts", {
    withCredentials: true,
  });
};

export const addToCart = async (productId: number, quantity: number) => {
  return await clientPost<unknown, AddToCartRequest>(
    "/carts/add-item",
    { product_id: productId, quantity },
    { withCredentials: true },
  );
};

export const removeFromCart = async (cartItemId: number, quantity: number) => {
  return await clientDelete<unknown, RemoveFromCartRequest>(
    "/carts/remove-item",
    { cart_item_id: cartItemId, quantity: quantity },
    { withCredentials: true },
  );
};
