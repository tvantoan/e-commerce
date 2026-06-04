"use client";
import "@/styles/toast.css";
import { useStore } from "@/stores/store";

export default function Toast() {
  const { toast } = useStore();

  if (!toast) return null;
  return (
    <div
      id="EtNp9ZzNm"
      role="status"
      aria-live="polite"
      aria-atomic="false"
      className="toasted-container top-center"
    >
      <div
        className="toasted toasted-primary success"
        style={{
          touchAction: "pan-y",
          userSelect: "none",
          WebkitTapHighlightColor: "rgba(0, 0, 0, 0)",
          opacity: "1",
          transform: "translateY(-35px)",
        }}
      >
        <svg
          height={15}
          aria-hidden="true"
          focusable="false"
          data-prefix="fas"
          data-icon="check-circle"
          role="img"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
          className="svg-inline--fa fa-check-circle"
        >
          <path
            fill="currentColor"
            d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"
            className=""
          ></path>
        </svg>
        &nbsp;<b>{toast}</b>
      </div>
    </div>
  );
}
