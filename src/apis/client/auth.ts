import { clientDelete, clientPost } from "@/lib/client";
import { RegisterRequest, TokenResponse } from "@/types/auth";
import { UserInfoResponse } from "@/types/user";

export const login = async (email: string, password: string) => {
  return await clientPost("auth/login", { email, password });
};

export const register = async (
  fullName: string,
  email: string,
  password: string,
) => {
  return await clientPost<unknown, RegisterRequest>("auth/register", {
    full_name: fullName,
    email,
    password,
  });
};

export const logout = async () => {
  return clientDelete("auth/logout");
};

export const refreshToken = async () => {
  return await clientPost<TokenResponse>(
    "auth/refresh-token",
    {},
    {
      withCredentials: true,
    },
  );
};

export const getUserInfo = async () => {
  return await clientPost<UserInfoResponse>(
    "auth/is-authenticated",
    {},
    {
      withCredentials: true,
    },
  );
};
