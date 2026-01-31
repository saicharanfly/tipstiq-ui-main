"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Heart,
  Wallet,
  Search,
  TrendingUp,
  BadgeCheck,
  Settings,
  Users,
  Sparkles,
} from "lucide-react";

export default function JoinPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<"fan" | "creator">("fan");

  const handleSelect = (role: "fan" | "creator") => {
    setSelected(role);
    setTimeout(() => {
      router.push(`/join/${role}`);
    }, 250);
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F9FBFE] via-[#E8F0FA] to-[#DDE9F7]" />

      <div className="relative z-10 flex items-center min-h-screen px-6">
        <div className="max-w-6xl mx-auto w-full px-12 py-16 rounded-3xl bg-white border border-black/5 shadow-[0_40px_100px_rgba(0,0,0,0.2)]">

          {/* HEADER */}
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-semibold text-[#0B1220]">
              Join Tipstiq
            </h1>

            <div className="mt-3 w-14 h-[3px] mx-auto rounded-full bg-[#C9A24D]" />

            <p className="mt-5 text-lg text-gray-600">
              Choose how you want to get started.
            </p>
          </div>

          {/* CARDS */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* FOR FANS */}
            <div className="rounded-3xl p-8 bg-gradient-to-br from-[#F9FBFE] to-[#EEF4FB] border border-black/5">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#4A6FA5]" />
                </div>
                <h2 className="text-2xl font-semibold text-[#0B1220]">
                  As Fan
                </h2>
              </div>

              <p className="mt-4 text-gray-600">
               You can Support the creators you love with transparent, ethical tipping.
              </p>

              <ul className="mt-6 space-y-4">
                <li className="flex gap-4">
                  <Heart className="w-5 h-5 text-[#4A6FA5]" />
                  <div>
                    <p className="font-medium">Support Directly</p>
                    <p className="text-sm text-gray-600">
                      Tip your favorite creators instantly with zero hidden fees
                    </p>
                  </div>
                </li>

                <li className="flex gap-4">
                  <Wallet className="w-5 h-5 text-[#4A6FA5]" />
                  <div>
                    <p className="font-medium">Simple Wallet</p>
                    <p className="text-sm text-gray-600">
                      Easy balance tracking with clear history
                    </p>
                  </div>
                </li>

                <li className="flex gap-4">
                  <Search className="w-5 h-5 text-[#4A6FA5]" />
                  <div>
                    <p className="font-medium">Discover Creators</p>
                    <p className="text-sm text-gray-600">
                      Find and follow verified creators
                    </p>
                  </div>
                </li>
              </ul>

              <button
                onClick={() => handleSelect("fan")}
                className={`mt-8 w-full py-4 rounded-xl font-semibold transition-all ${
                  selected === "fan"
                    ? "bg-[#4A6FA5] text-white shadow-md"
                    : "border-2 border-[#4A6FA5] text-[#4A6FA5] hover:bg-[#4A6FA5]/10"
                }`}
              >
                Start as Fan →
              </button>
            </div>

            {/* FOR CREATORS */}
            <div className="rounded-3xl p-8 bg-gradient-to-br from-[#FFFDF7] to-[#FBF4DF] border border-black/5">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-yellow-100 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-[#C9A24D]" />
                </div>
                <h2 className="text-2xl font-semibold text-[#0B1220]">
                  As Creator
                </h2>
              </div>

              <p className="mt-4 text-gray-600">
               You can Build your audience and grow sustainable income with full transparency.
              </p>

              <ul className="mt-6 space-y-4">
                <li className="flex gap-4">
                  <TrendingUp className="w-5 h-5 text-[#C9A24D]" />
                  <div>
                    <p className="font-medium">Grow Earnings</p>
                    <p className="text-sm text-gray-600">
                      Transparent, long-term revenue mechanics
                    </p>
                  </div>
                </li>

                <li className="flex gap-4">
                  <BadgeCheck className="w-5 h-5 text-[#C9A24D]" />
                  <div>
                    <p className="font-medium">Verified Status</p>
                    <p className="text-sm text-gray-600">
                      Stand out with trust badges and verification
                    </p>
                  </div>
                </li>

                <li className="flex gap-4">
                  <Settings className="w-5 h-5 text-[#C9A24D]" />
                  <div>
                    <p className="font-medium">Full Control</p>
                    <p className="text-sm text-gray-600">
                      Manage earnings, cash-outs, and community
                    </p>
                  </div>
                </li>
              </ul>

              <button
                onClick={() => handleSelect("creator")}
                className={`mt-8 w-full py-4 rounded-xl font-semibold transition-all ${
                  selected === "creator"
                    ? "bg-gradient-to-r from-[#E6D08C] via-[#C9A24D] to-[#B8923F] text-[#0B1220] shadow-md"
                    : "border-2 border-[#C9A24D] hover:bg-[#C9A24D]/20"
                }`}
              >
                Apply as Creator →
              </button>
            </div>
          </div>

          <p className="mt-10 text-center text-sm text-gray-500">
            You can always switch roles later.
          </p>
        </div>
      </div>
    </main>
  );
}
