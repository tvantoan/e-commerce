"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type AppErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function AppError({ error, reset }: AppErrorProps) {
  const pathname = usePathname();

  useEffect(() => {
    console.error("[AppError] Route:", pathname, error);
  }, [error, pathname]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 px-4 py-10 text-neutral-100">
      <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/30 backdrop-blur">
        <p className="text-sm tracking-[0.3em] text-red-300 uppercase">
          Đã xảy ra lỗi
        </p>
        <h1 className="mt-3 text-2xl font-semibold text-white">
          Không thể tải trang này
        </h1>
        <p className="mt-3 text-sm leading-6 text-neutral-300">
          Vị trí hiện tại:{" "}
          <span className="font-medium text-white">{pathname || "/"}</span>
        </p>
        <p className="mt-2 text-sm leading-6 text-neutral-300">
          Thông điệp lỗi:{" "}
          <span className="font-medium text-red-200">{error.message}</span>
        </p>
        {error.digest ? (
          <p className="mt-2 text-xs text-neutral-400">
            Error digest: {error.digest}
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200"
          >
            Thử lại
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Tải lại trang
          </button>
        </div>
        <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-neutral-300">
          Nếu lỗi đến từ API, kiểm tra log có tiền tố{" "}
          <span className="font-medium text-white">[serverFetch]</span> hoặc{" "}
          <span className="font-medium text-white">[axiosClient]</span> để biết
          đúng endpoint và phương thức gây lỗi.
        </div>
      </div>
    </main>
  );
}
