"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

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
   FAN SIGNUP PAGE
---------------------------------------- */
export default function FanSignupPage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // ❌ PASSWORDS DO NOT MATCH
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // ✅ SUCCESS
    setError("");
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
      router.push("/signin");
    }, 2500);
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">

      {/* FAN LANE BACKGROUND GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F9FBFE] via-[#E8F0FA] to-[#DDE9F7]" />

      {/* SUCCESS TOAST */}
      {showToast && (
        <SuccessToast message="Account successfully created." />
      )}

      <div className="relative z-10 bg-white rounded-2xl p-10 w-full max-w-lg shadow-xl">

        <h1 className="text-2xl font-semibold text-[#0B1220] text-center">
          Create Fan Account
        </h1>

        <p className="mt-2 text-sm text-gray-500 text-center">
          Join Tipstiq and start supporting creators you love.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

          {/* FULL NAME */}
          <input
            type="text"
            placeholder="Full Name"
            required
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#4A6FA5]/40"
          />

          {/* USERNAME */}
          <input
            type="text"
            placeholder="Username"
            required
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#4A6FA5]/40"
          />

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email Address"
            required
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#4A6FA5]/40"
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#4A6FA5]/40"
          />

          {/* CONFIRM PASSWORD */}
          <input
            type="password"
            placeholder="Confirm Password"
            required
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setError("");
            }}
            className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#4A6FA5]/40"
          />

          {/* PASSWORD ERROR */}
          {error && (
            <p className="text-sm text-center font-medium text-[#D64545]">
              {error}
            </p>
          )}

          {/* TERMS */}
          <label className="flex items-start gap-2 text-sm text-gray-600">
            <input type="checkbox" required className="mt-1" />
            I agree to the{" "}
            <span className="text-[#4A6FA5] font-medium cursor-pointer">
              Terms & Conditions
            </span>
          </label>

          {/* SUBMIT */}
          <button
            type="submit"
            className="
              w-full py-3 rounded-lg
              bg-gradient-to-r from-[#5B82BD] via-[#4A6FA5] to-[#355C9A]
              text-white font-semibold
              shadow-md
              hover:brightness-[0.97]
              transition-all
            "
          >
            Create Account
          </button>
        </form>
      </div>
    </main>
  );
}
