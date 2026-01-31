"use client";

import { useState } from "react";

/* ----------------------------------------
   SUCCESS TOAST
---------------------------------------- */
function SuccessToast({ message }: { message: string }) {
  return (
    <div
      className="fixed top-20 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg text-white text-sm font-medium animate-slide-in"
      style={{ backgroundColor: "#2ECC71" }}
    >
      <span className="text-lg">✔</span>
      <span>{message}</span>
    </div>
  );
}

/* ----------------------------------------
   CREATOR SIGNUP PAGE
---------------------------------------- */
export default function CreatorSignupPage() {
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 3500);
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">

      {/* CREATOR LANE BACKGROUND GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFF6DB] via-[#F4E8C6] to-[#EAD89B]" />

      {/* SUCCESS TOAST */}
      {showToast && (
        <SuccessToast message="Your application has been successfully submitted. Our team will review it and contact you via email within 24–48 hours." />
      )}

      <div className="relative z-10 bg-white rounded-2xl p-10 w-full max-w-lg shadow-xl">

        <h1 className="text-2xl font-semibold text-[#0B1220] text-center">
          Creator Application
        </h1>

        <p className="mt-2 text-sm text-gray-500 text-center">
          Apply to become a verified creator on Tipstiq.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

          <input
            type="text"
            placeholder="Creator / Brand Name"
            required
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#C9A24D]/40"
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#C9A24D]/40"
          />

          <input
            type="url"
            placeholder="Primary Social Link (YouTube, X, Instagram)"
            required
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#C9A24D]/40"
          />

          <select
            required
            className="w-full border rounded-lg px-4 py-3 text-gray-600 focus:ring-2 focus:ring-[#C9A24D]/40"
          >
            <option value="">Content Category</option>
            <option>Finance</option>
            <option>Crypto / Web3</option>
            <option>Sports</option>
            <option>Gaming</option>
            <option>Education</option>
            <option>Entertainment</option>
            <option>Other</option>
          </select>

          <select
            required
            className="w-full border rounded-lg px-4 py-3 text-gray-600 focus:ring-2 focus:ring-[#C9A24D]/40"
          >
            <option value="">Audience Size</option>
            <option>Less than 10k</option>
            <option>10k – 50k</option>
            <option>50k – 100k</option>
            <option>100k+</option>
          </select>

          <label className="flex items-start gap-2 text-sm text-gray-600">
            <input type="checkbox" required className="mt-1" />
            I agree to the{" "}
            <span className="text-[#C9A24D] font-medium cursor-pointer">
              Creator Terms & Guidelines
            </span>
          </label>

          <button
            type="submit"
            className="
              w-full py-3 rounded-lg
              bg-gradient-to-r from-[#E6D08C] via-[#C9A24D] to-[#B8923F]
              text-white font-semibold
              shadow-md
              hover:brightness-[0.97]
              transition-all
            "
          >
            Apply as Creator
          </button>
        </form>
      </div>
    </main>
  );
}
