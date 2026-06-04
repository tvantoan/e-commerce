"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useStore } from "@/stores/store";

export default function RouteChangeResetter() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const closeDialog = useStore((state) => state.closeDialog);

  useEffect(() => {
    closeDialog();
  }, [pathname, searchParams, closeDialog]);

  return null;
}
