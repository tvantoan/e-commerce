import { NextRequest, NextResponse } from "next/server";

export async function proxy(req: NextRequest) {
  const accessToken = req.cookies.get("accessToken")?.value;
  const hasRefreshToken = req.cookies.has("Refresh");
  const { pathname, searchParams } = req.nextUrl;
  const preUrl = searchParams.get("pre_url");
  // ĐÃ ĐĂNG NHẬP (Có accessToken): Không cho quay lại các trang login/register nữa
  if (accessToken && pathname.startsWith("/auth")) {
    // Nếu có pre_url thì quay lại trang cũ, không thì về trang chủ "/"
    const dest = preUrl && !preUrl.startsWith("/auth") ? preUrl : "/";
    return NextResponse.redirect(new URL(dest, req.url));
  }
  // CHƯA ĐĂNG NHẬP (Mất cả accessToken lẫn refreshToken): Chặn cứng, đá ra trang Login
  if (
    !accessToken &&
    !hasRefreshToken &&
    !pathname.startsWith("/auth") &&
    pathname !== "/login/success"
  ) {
    const loginUrl = new URL("/auth/login", req.url);
    // Lưu lại cái link đang cố vào bằng "pre_url" để đăng nhập xong quay lại
    loginUrl.searchParams.set("pre_url", pathname);
    return NextResponse.redirect(loginUrl);
  }
  // MẤT ACCESS TOKEN NHƯNG CÒN REFRESH COOKIE:
  // Cho phép đi tiếp vào trang, file Proxy API (route.ts) dưới ngầm sẽ tự lo việc refresh sau.
  return NextResponse.next();
}
// Giữ nguyên config matcher loại trừ các file tĩnh và trang public của ông
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|sitemap.xml|robots.txt|public|$|product(?:/.*)?|category(?:/.*)?|test|user|\\..*|.*\\.(?:svg|jpg|jpeg|png|gif|webp|ico|csv|docx?|xlsx?|zip|pdf)$).*)",
  ],
};
