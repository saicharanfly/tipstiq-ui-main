"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/* ----------------------------------------
   TOAST (SUCCESS ONLY)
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
   SIGN IN PAGE
---------------------------------------- */
export default function SigninPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [attempts, setAttempts] = useState(0);

  const [inlineMessage, setInlineMessage] = useState<{
    type: "warning" | "error" | null;
    text: string;
  }>({ type: null, text: "" });

  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // 🔐 ROLE-BASED DEMO ACCOUNTS
  const PASSWORD = "password123";

  const ROLE_EMAILS = {
    fan: "fan@tipstiq.com",
    creator: "creator@tipstiq.com",
    admin: "admin@tipstiq.com",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let redirectPath: string | null = null;

    // ✅ AUTHENTICATED EMAIL + PASSWORD
    if (password === PASSWORD) {
      if (email === ROLE_EMAILS.fan) {
        redirectPath = "/dashboard/fan";
      } else if (email === ROLE_EMAILS.creator) {
        redirectPath = "/dashboard/creator";
      } else if (email === ROLE_EMAILS.admin) {
        redirectPath = "/dashboard/admin";
      }
    }

    if (redirectPath) {
      setAttempts(0);
      setInlineMessage({ type: null, text: "" });
      setShowSuccessToast(true);

      setTimeout(() => {
        setShowSuccessToast(false);
        router.push(redirectPath);
      }, 500);

      return;
    }

    // ❌ FAILURE → INLINE MESSAGE
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (newAttempts > 3) {
      setInlineMessage({
        type: "error",
        text: "Too many failed attempts. Please try again later.",
      });
    } else {
      setInlineMessage({
        type: "warning",
        text: `Incorrect email or password. Attempt ${newAttempts} of 3.`,
      });
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      {/* FAN LANE BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F9FBFE] via-[#E8F0FA] to-[#DDE9F7]" />

      {/* SUCCESS TOAST */}
      {showSuccessToast && (
        <SuccessToast message="Logged in successfully." />
      )}

      <div className="relative z-10 bg-white rounded-2xl p-10 w-full max-w-lg shadow-xl">
        <h1 className="text-2xl font-semibold text-[#0B1220] text-center">
          Sign in to Tipstiq
        </h1>

        <p className="mt-2 text-sm text-gray-500 text-center">
          Welcome back. Please enter your details.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setInlineMessage({ type: null, text: "" });
            }}
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/40"
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setInlineMessage({ type: null, text: "" });
            }}
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/40"
          />

          {/* OPTIONS */}
          <div className="flex items-center justify-between text-sm text-gray-600">
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember me
            </label>

            <Link
              href="/forgot-password"
              className="text-[#4A6FA5] hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          {/* INLINE WARNING / ERROR ONLY */}
          {inlineMessage.type && (
            <p
              className="text-sm font-medium text-center"
              style={{
                color:
                  inlineMessage.type === "warning"
                    ? "#F5A623"
                    : "#D64545",
              }}
            >
              {inlineMessage.text}
            </p>
          )}

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={attempts > 3}
            className="
              w-full py-3 rounded-lg
              bg-gradient-to-r from-[#5B82BD] via-[#4A6FA5] to-[#355C9A]
              text-white font-semibold
              shadow-md
              hover:brightness-[0.97]
              transition-all
              disabled:opacity-50 disabled:cursor-not-allowed
            "
          >
            Sign In
          </button>
        </form>

        {/* FOOTER */}
        <p className="mt-8 text-sm text-gray-500 text-center">
          Don’t have an account?{" "}
          <Link
            href="/join"
            className="text-[#4A6FA5] font-medium hover:underline"
          >
            Join Tipstiq
          </Link>
        </p>
      </div>
    </main>
  );
}
