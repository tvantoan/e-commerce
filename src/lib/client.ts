import axios, {
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { transformData } from "@/utils/fetchHelper";

// Giả định kiểu dữ liệu sau khi transformData xử lý.
// Nếu transformData chỉ bóc tách giữ nguyên TResponse, hãy để là TResponse.
type TransformedData<T> = T;

export type BaseResponse<TResponse> = {
  data: TResponse;
  path: string;
  duration: string;
  method: string;
};

type AxiosErrorContext = {
  method?: string;
  url?: string;
  status?: number;
  statusText?: string;
  data?: unknown;
};

const buildAxiosErrorMessage = (
  error: unknown,
  context?: AxiosErrorContext,
) => {
  const method =
    (axios.isAxiosError(error)
      ? error.config?.method
      : context?.method
    )?.toUpperCase() ?? "UNKNOWN";
  const url = axios.isAxiosError(error)
    ? (error.config?.url ?? "unknown url")
    : (context?.url ?? "unknown url");
  const status = axios.isAxiosError(error)
    ? (error.response?.status ?? context?.status)
    : context?.status;
  const statusText = axios.isAxiosError(error)
    ? (error.response?.statusText ?? context?.statusText)
    : context?.statusText;
  const responseData = axios.isAxiosError(error)
    ? (error.response?.data ?? context?.data)
    : context?.data;
  const responseDetails =
    typeof responseData === "string"
      ? responseData
      : responseData && typeof responseData === "object"
        ? JSON.stringify(responseData)
        : "";

  return `[axiosClient] ${method} ${url} failed${status ? ` with ${status}${statusText ? ` ${statusText}` : ""}` : ""}${responseDetails ? ` - ${responseDetails}` : ""}`;
};

const axiosClient = axios.create({
  baseURL: "/api/proxy",
  withCredentials: false,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  return config;
});

// Lưu ý: Interceptor đã return về dữ liệu đã transform (apiContent)
// chứ không còn nguyên vẹn object BaseResponse ban đầu nữa.
axiosClient.interceptors.response.use(
  (response: AxiosResponse) => {
    try {
      const axiosData = response.data as BaseResponse<any>;
      const apiContent = axiosData.data;

      // Hàm này trả về dữ liệu thuần (ví dụ: Category, Product...)
      return transformData(apiContent);
    } catch (error) {
      const message = buildAxiosErrorMessage(error, {
        method: response.config.method,
        url: response.config.url,
        status: response.status,
        statusText: response.statusText,
        data: response.data,
      });
      console.error(message);
      throw new Error(message);
    }
  },
  (error) => {
    const message = buildAxiosErrorMessage(error);
    console.error(message);
    throw new Error(message);
  },
);

/**
 * SỬA CÚ PHÁP GENERIC Ở ĐÂY:
 * Khai báo biến Generic là <TResponse>,
 * và kiểu dữ liệu trả về thực tế là TransformedData<TResponse> (đã qua hàm transform)
 */
export const clientGet = async <TResponse>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<TransformedData<TResponse>> => {
  const response = await axiosClient.get(url, config);
  return response as unknown as TransformedData<TResponse>;
};

export const clientPost = async <TResponse, TRequest = unknown>(
  url: string,
  data?: TRequest,
  config?: AxiosRequestConfig,
): Promise<TransformedData<TResponse>> => {
  const response = await axiosClient.post(url, data, config);
  return response as unknown as TransformedData<TResponse>;
};

export const clientPut = async <TResponse, TRequest = unknown>(
  url: string,
  data?: TRequest,
  config?: AxiosRequestConfig,
): Promise<TransformedData<TResponse>> => {
  const response = await axiosClient.put(url, data, config);
  return response as unknown as TransformedData<TResponse>;
};

export const clientPatch = async <TResponse, TRequest = unknown>(
  url: string,
  data?: TRequest,
  config?: AxiosRequestConfig,
): Promise<TransformedData<TResponse>> => {
  const response = await axiosClient.patch(url, data, config);
  return response as unknown as TransformedData<TResponse>;
};

export const clientDelete = async <TResponse, TRequest = unknown>(
  url: string,
  data?: TRequest,
  config?: AxiosRequestConfig,
): Promise<TransformedData<TResponse>> => {
  const response = await axiosClient.delete(url, {
    ...config,
    data: data,
  });
  return response as unknown as TransformedData<TResponse>;
};
