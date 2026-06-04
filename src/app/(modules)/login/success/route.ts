import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const accessToken = searchParams.get("accessToken");
  const preUrl = searchParams.get("pre_url") || "/";

  if (!accessToken) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  const response = NextResponse.redirect(new URL(preUrl, request.url));

  response.cookies.set("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60,
  });

  return response;
}
