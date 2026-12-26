"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      className="secondary-button"
      onClick={() => router.push("/dashboard")}
    >
      Back to Dashboard
    </button>
  );
}
