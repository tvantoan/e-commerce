export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 px-4 text-neutral-100">
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-white/5 px-8 py-10 shadow-2xl shadow-black/30 backdrop-blur">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-neutral-700 border-t-white" />
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-neutral-400">
            Đang tải
          </p>
          <p className="mt-2 text-lg font-semibold text-white">
            Đang chuẩn bị dữ liệu cho trang hiện tại
          </p>
          <p className="mt-2 max-w-md text-sm leading-6 text-neutral-300">
            Nếu đứng quá lâu ở màn này, khả năng cao một request đang chờ từ API hoặc một đoạn server component chưa trả về dữ liệu.
          </p>
        </div>
      </div>
    </main>
  );
}