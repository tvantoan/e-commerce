import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const BACKEND_URL = "https://api.ecommerce.tmsherk.id.vn/api/v1";

async function handleProxy(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const resolvedParams = await params;
  const targetPath = resolvedParams.path.join("/");

  const { searchParams } = new URL(request.url);
  const queryString = searchParams.toString();
  const backendUrl = `${BACKEND_URL}/${targetPath}${queryString ? "?" + queryString : ""}`;

  // 1. Chuẩn bị headers gửi sang Backend
  const headers = new Headers();
  headers.set("Content-Type", "application/json");
  headers.set("accept", "application/json");

  // Bốc cả cookie của trình duyệt gửi lên Proxy
  const myCookies = request.headers.get("cookie");
  if (myCookies) {
    headers.set("cookie", myCookies);
  }

  // Tự động bốc accessToken từ cookie Next.js để đính sang Backend
  const cookieStore = await cookies();
  let accessToken = cookieStore.get("accessToken")?.value;

  // Phòng hờ nếu cookieStore của Next.js bị chậm, bóc từ chuỗi cookie thô
  if (!accessToken && myCookies) {
    const match = myCookies.match(/accessToken=([^;]+)/);
    if (match) accessToken = match[1];
  }

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  // 2. 🔥 SỬA LỖI ĐỌC BODY: Dùng clone() và text() để an toàn cho luồng stream
  let body: any = undefined;
  if (["POST", "PUT", "PATCH", "DELETE"].includes(request.method)) {
    try {
      const reqClone = request.clone();
      const rawText = await reqClone.text();
      if (rawText && rawText !== "{}") {
        body = rawText;
      }
    } catch (e) {
      body = undefined;
    }
  }

  try {
    // 3. Bắn request sang Backend lần đầu
    let backendResponse = await fetch(backendUrl, {
      method: request.method,
      headers,
      body,
    });

    // 🌟 4. XỬ LÝ REFRESH TOKEN TỰ ĐỘNG KHI 401
    if (
      backendResponse.status === 401 &&
      targetPath !== "auth/refresh-token" &&
      targetPath !== "auth/login"
    ) {
      console.log("--- 🔄 ACCESS TOKEN HẾT HẠN, ĐANG REFRESH TỰ ĐỘNG ---");

      // Gọi API refresh token của Backend bằng đường dẫn tuyệt đối
      const refreshRes = await fetch(`${BACKEND_URL}/auth/refresh-token`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          accept: "application/json",
          cookie: myCookies || "", // Truyền cookie chứa refreshToken sang Backend
        },
      });

      if (refreshRes.ok) {
        const refreshData = await refreshRes.json().catch(() => ({}));
        const newAccessToken =
          refreshData?.data?.accessToken || refreshData?.accessToken;

        if (newAccessToken) {
          console.log("--- ✅ REFRESH THÀNH CÔNG, GỬI LẠI REQUEST CŨ ---");

          // Đính cái accessToken mới tinh này vào Header và gọi lại API cũ
          headers.set("Authorization", `Bearer ${newAccessToken}`);
          backendResponse = await fetch(backendUrl, {
            method: request.method,
            headers,
            body,
          });

          // Đọc dữ liệu của request cũ sau khi gọi lại thành công
          const finalData = await backendResponse.json().catch(() => ({}));
          const response = NextResponse.json(finalData, {
            status: backendResponse.status,
          });

          // Cập nhật lại accessToken mới vào Cookie trình duyệt
          response.cookies.set("accessToken", newAccessToken, {
            httpOnly: true,
            secure: false,
            path: "/",
            sameSite: "lax",
            maxAge: 60 * 60,
          });

          return response;
        }
      } else {
        console.log(
          "--- ❌ REFRESH THẤT BẠI (REFRESH TOKEN HẾT HẠN) -> ÉP LOGOUT ---",
        );
        return NextResponse.json(
          { message: "Session expired. Please login again." },
          { status: 401 },
        );
      }
    }

    // 5. Trả về data bình thường nếu không dính 401
    const data = await backendResponse.json().catch(() => ({}));
    console.log("Backend response data:", data);

    const response = NextResponse.json(data, {
      status: backendResponse.status,
    });

    // Đồng bộ Set-Cookie từ Backend về localhost của Trình duyệt
    const backendCookies = backendResponse.headers.getSetCookie();
    if (backendCookies.length > 0) {
      backendCookies.forEach((cookieStr) => {
        const [nameValue] = cookieStr.split(";");
        const [name, value] = nameValue.split("=");
        response.cookies.set(name.trim(), value.trim(), {
          httpOnly: true,
          secure: false,
          path: "/",
          sameSite: "lax",
        });
      });
    }

    // Lưu accessToken khi đăng nhập thành công
    const token = data?.data?.accessToken || data?.accessToken;
    if (targetPath === "auth/login" && token) {
      response.cookies.set("accessToken", token, {
        httpOnly: true,
        secure: false,
        path: "/",
        sameSite: "lax",
        maxAge: 60 * 60,
      });
    }

    return response;
  } catch (error) {
    console.error("Lỗi sập hệ thống Proxy:", error);
    return NextResponse.json(
      { message: "Proxy Server Error", error },
      { status: 500 },
    );
  }
}

export {
  handleProxy as GET,
  handleProxy as POST,
  handleProxy as PUT,
  handleProxy as DELETE,
};
