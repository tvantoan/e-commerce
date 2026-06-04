import { clientGet, clientPost } from "@/lib/client";
import {
  CreateOrderRequest,
  CreateOrderResponse,
  GenerateUrlResponse,
} from "@/types/order";

export const createOrder = async ({
  cart_items_ids,
  address,
  phone,
  payment_method,
}: CreateOrderRequest) => {
  return await clientPost<CreateOrderResponse, CreateOrderRequest>(
    "/orders",
    { cart_items_ids, address, phone, payment_method },
    { withCredentials: true },
  );
};

export const getOrderById = async (orderId: number) => {
  return await clientGet<CreateOrderResponse>(`/orders/${orderId}`, {
    withCredentials: true,
  });
};

export const regenarateUrlPayment = async (orderId: number) => {
  return await clientPost<GenerateUrlResponse>(
    `/orders/regenerate-payment-url/${orderId}`,
    { order_id: orderId },
    { withCredentials: true },
  );
};
