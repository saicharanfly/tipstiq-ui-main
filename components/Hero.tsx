"use client";

import Section from "./Section";
import FadeIn from "./FadeIn";
import Link from "next/link";
import { Users, TrendingUp } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative bg-#F6F7F9 overflow-hidden">

      {/*BACKGROUND IMAGE 
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/growths12.png"
          alt=""
          fill
          priority
          className="object-cover opacity-40 blur-[2px]"
        />
      </div>*/}

      {/* SOFT COLOR WASH */}
      <div className="absolute inset-0 bg-[#FFFDF7]/30 pointer-events-none" />

      <Section className="relative z-10 py-28">
        <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto px-6">

         {/* ================= LEFT SIDE ================= */}
<div className="max-w-xl relative">

  {/* SOFT BACKDROP GLOW (VERY SUBTLE) */}
  <div className="absolute -inset-6 bg-white/30 blur-3xl opacity-40 pointer-events-none" />

  {/* CONTENT */}
  <div className="relative z-10">

    {/* BADGE */}
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4A6FA5]/15 text-[#4A6FA5] text-sm font-medium mb-5 backdrop-blur-sm">
      <span className="w-4 h-4 rounded-full border border-[#4A6FA5]/40 flex items-center justify-center text-xs">
        ✓
      </span>
      Ethics-First Financial Platform
    </div>

    {/* TITLE */}
    <h1 className="text-[48px] leading-[1.08] font-semibold text-[#1C1F24] drop-shadow-[0_1px_1px_rgba(0,0,0,0.08)]">
      <span className="block">Empower</span>
      <span className="block">Creators with</span>

      <span className="block text-[#C9A24D] font-semibold relative mt-1">
        Transparent
      </span>

      <span className="block text-[#C9A24D] font-semibold relative">
        Value

      {/* CURVED UNDERLINE */}
<svg
  className="absolute left-0 bottom-[-8px]"
  width="120"
  height="14"
  viewBox="0 0 120 14"
  fill="none"
>
  <path
    d="M5 6 C 35 12, 85 12, 115 6"
    stroke="#C9A24D"
    strokeWidth="5"
    strokeLinecap="round"
    vectorEffect="non-scaling-stroke"
  />
</svg>

      </span>
    </h1>

    {/* DESCRIPTION */}
    <p className="mt-6 text-[16px] leading-relaxed text-gray-700 drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] max-w-lg">
      A creator-first platform for digital tipping, long-term wealth
      building, and community-driven governance. Built on ethics,
      transparency, and trust.
    </p>

    {/* CTA */}
    <div className="mt-8 flex gap-4">
      <Link
        href="/join"
        className="px-6 py-3 rounded-xl 
                  bg-[#4A6FA5] text-white font-medium 
                  shadow-[0_6px_18px_rgba(74,111,165,0.35)] 
                  hover:opacity-90 transition"
        >
        Join Tipstiq →
      </Link>

      <Link
      href="/search"
       className="px-6 py-3 rounded-xl border border-[#4A6FA5]/50 text-[#4A6FA5] font-medium backdrop-blur-sm hover:bg-[#4A6FA5]/5 transition">
        Explore as Fan
      </Link>
    </div>
    {/* STATS */}
    <div className="mt-6 flex gap-8 text-sm text-gray-500">
      
      {/* CREATORS */}
      <div className="flex items-center gap-2">
        <Users className="w-4 h-4 text-[#4A6FA5]" />
        <span className="font-medium text-[#1C1F24]">1,200+</span>
        <span>Creators</span>
      </div>

      {/* TIPPED / GROWTH */}
      <div className="flex items-center gap-2">
        <TrendingUp className="w-4 h-4 text-green-600" />
        <span className="font-medium text-[#1C1F24]">$2.4M</span>
        <span>Tipped</span>
      </div>

    </div>


  </div>
</div>


          {/* ================= RIGHT CARD ================= */}
<FadeIn delay={100}>
  <div className="relative max-w-lg mx-auto">

    {/* FLOATING NEW TIP */}
    <div className="absolute right-6 top-24 bg-white rounded-xl 
      shadow-[0_12px_30px_rgba(0,0,0,0.15)] 
      border border-black/5 
      px-5 py-3 flex items-center gap-3 z-10">

      <div className="w-8 h-8 rounded-full bg-[#C9A24D] flex items-center justify-center text-white text-sm font-semibold">
        +
      </div>

      <div className="text-sm leading-tight">
        <p className="font-medium text-[#1C1F24]">New Tip!</p>
        <p className="text-xs text-gray-500">50 TIPS from @alex</p>
      </div>
    </div>

    {/* MAIN CARD */}
    <div className="bg-white rounded-2xl 
    shadow-[0_16px_40px_rgba(0,0,0,0.10)] 
    border border-black/5 
    p-8">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-medium">
            S
          </div>

          <div>
            <p className="font-medium text-lg text-[#1C1F24]">
              Sarah Chen
            </p>
            <p className="text-sm text-gray-500">Verified Creator</p>
          </div>
        </div>

        <span className="px-4 py-1.5 text-xs rounded-full bg-green-100 text-green-700">
          Active
        </span>
      </div>

      {/* BALANCE */}
      <div className="bg-[#F7F7F5] rounded-xl p-5 mb-8 border border-black/5">
        <p className="text-sm text-gray-500 mb-2">Total Balance</p>

        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-medium text-[#1C1F24]">
            12,450
          </span>
          <span className="text-sm text-gray-500">TIPS</span>
        </div>

        <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
          ↗ +24.5% this month
        </p>
      </div>

      {/* ACTIONS */}
      <div className="flex items-center justify-between">
        <button className="px-10 py-3 rounded-full bg-[#C9A24D] text-white font-medium text-sm hover:opacity-90 transition">
          Cash Out
        </button>

        <button className="text-sm text-gray-500 hover:text-gray-700 transition">
          View History
        </button>
      </div>
    </div>
  </div>
</FadeIn>


        </div>
      </Section>
    </section>
  );
}
