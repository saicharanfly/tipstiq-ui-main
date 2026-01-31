"use client";
import { useSearchParams } from "next/navigation";

export default function SearchResults() {
  const q = useSearchParams().get("q");

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold">
        Search results for “{q}”
      </h1>
    </div>
  );
}
