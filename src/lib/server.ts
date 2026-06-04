import { cookies } from "next/headers";
import { transformData } from "@/utils/fetchHelper";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// 1. Tận dụng TRequest bằng cách định nghĩa lại kiểu dữ liệu cho body
interface CustomOptions<TRequest> extends Omit<RequestInit, "body"> {
  requireAuth?: boolean;
  body?: TRequest;
}

const buildApiErrorMessage = (
  url: string,
  method: string,
  status?: number,
  statusText?: string,
  details?: unknown,
) => {
  const normalizedMethod = method.toUpperCase();
  const statusPart = status
    ? `${status}${statusText ? ` ${statusText}` : ""}`
    : "unknown status";
  const detailPart =
    typeof details === "string"
      ? details
      : details && typeof details === "object"
        ? JSON.stringify(details)
        : "";

  return `[serverFetch] ${normalizedMethod} ${url} failed with ${statusPart}${detailPart ? ` - ${detailPart}` : ""}`;
};

// 2. Truyền TRequest vào CustomOptions. Thiết lập mặc định là any hoặc unknown nếu không truyền
export const serverFetch = async <TResponse, TRequest = unknown>(
  url: string,
  options?: CustomOptions<TRequest>,
): Promise<TResponse> => {
  const requireAuth = options?.requireAuth ?? false;
  const headers = new Headers(options?.headers);
  const method = options?.method ?? "GET";

  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  try {
    if (requireAuth) {
      const cookieStore = await cookies();
      const cookieString = cookieStore.toString();

      if (cookieString) {
        headers.set("Cookie", cookieString);
      }
    }

    const { requireAuth: _, body, ...restOptions } = options || {};

    // 3. Tự động stringify body nếu body thuộc kiểu Object/Array (phù hợp với Content-Type application/json)
    let serializedBody: BodyInit | null | undefined = body as any;
    if (
      body &&
      typeof body === "object" &&
      !(body instanceof Blob) &&
      !(body instanceof FormData)
    ) {
      serializedBody = JSON.stringify(body);
    }

    const res = await fetch(`${API_URL}${url}`, {
      ...restOptions,
      method,
      headers,
      body: serializedBody,
    });

    if (!res.ok) {
      const errorResponse = res.clone();
      const errorBody = await errorResponse
        .json()
        .catch(async () => await errorResponse.text().catch(() => ""));
      const message = buildApiErrorMessage(
        url,
        method,
        res.status,
        res.statusText,
        errorBody,
      );

      console.error(message);
      throw new Error(message);
    }

    const json = await res.json();
    return transformData(json.data) as TResponse;
  } catch (error) {
    if (error instanceof Error) {
      throw error.message.startsWith("[serverFetch]")
        ? error
        : new Error(
            `[serverFetch] ${method.toUpperCase()} ${url} failed: ${error.message}`,
          );
    }

    throw new Error(
      `[serverFetch] ${method.toUpperCase()} ${url} failed with an unknown error`,
    );
  }
};
