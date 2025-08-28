"use client";
import { useRouter } from "next/navigation";

export default function BackButton({ label = "Back" }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="inline-flex items-center gap-2 px-3 py-1.5 border rounded-full text-sm hover:bg-gray-50"
    >
      <span className="text-lg">←</span>
      <span>{label}</span>
    </button>
  );
}


