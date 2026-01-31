"use client";

import Link from "next/link";

export default function FanDashboard() {
  return (
    <main className="min-h-screen bg-[#F6F7F9] px-6 py-10">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* HEADER */}
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-[#0B1220]">
            Fan Dashboard
          </h1>
          <Link href="/" className="text-sm text-[#4A6FA5]">
            Logout
          </Link>
        </header>

        {/* WALLET OVERVIEW */}
        <section className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow">
            <p className="text-sm text-gray-500">Token Balance</p>
            <p className="text-2xl font-semibold mt-2">120 TQ</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow">
            <p className="text-sm text-gray-500">Total Tips Sent</p>
            <p className="text-2xl font-semibold mt-2">₹3,200</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow">
            <p className="text-sm text-gray-500">Saved Creators</p>
            <p className="text-2xl font-semibold mt-2">8</p>
          </div>
        </section>

        {/* TIP HISTORY */}
        <section className="bg-white rounded-xl p-6 shadow">
          <h2 className="font-semibold mb-4">Recent Tips</h2>
          <ul className="space-y-3 text-sm text-gray-600">
            <li>₹200 → @music_creator</li>
            <li>₹100 → @tech_creator</li>
            <li>₹500 → @artist_xyz</li>
          </ul>
        </section>

      </div>
    </main>
  );
}
