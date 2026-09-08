"use client";

import React, { useEffect, useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Toast } from "@/app/components/Toast";

export function WelcomeToast() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [message, setMessage] = useState<string | null>(() =>
    searchParams.get("welcome") === "1" ? "Welcome to DevFlow!" : null
  );

  useEffect(() => {
    if (searchParams.get("welcome") !== "1") return;
    // Strip the param so refresh/back-navigation doesn't replay the toast
    const params = new URLSearchParams(searchParams.toString());
    params.delete("welcome");
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once on mount only

  if (!message) return null;

  return <Toast message={message} onDismiss={() => setMessage(null)} />;
}