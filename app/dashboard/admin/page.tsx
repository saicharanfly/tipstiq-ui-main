"use client";

import Link from "next/link";

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-[#F6F7F9] px-6 py-10">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* HEADER */}
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-[#0B1220]">
            Admin Console
          </h1>
          <Link href="/" className="text-sm text-[#4A6FA5]">
            Logout
          </Link>
        </header>

        {/* METRICS */}
        <section className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 shadow">
            <p className="text-sm text-gray-500">Total Users</p>
            <p className="text-xl font-semibold mt-2">1,240</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow">
            <p className="text-sm text-gray-500">Creators</p>
            <p className="text-xl font-semibold mt-2">180</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow">
            <p className="text-sm text-gray-500">Total Tips</p>
            <p className="text-xl font-semibold mt-2">₹6.8L</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow">
            <p className="text-sm text-gray-500">Pending Reviews</p>
            <p className="text-xl font-semibold mt-2">12</p>
          </div>
        </section>

        {/* CREATOR APPLICATIONS */}
        <section className="bg-white rounded-xl p-6 shadow">
          <h2 className="font-semibold mb-4">Creator Applications</h2>
          <ul className="space-y-3 text-sm text-gray-600">
            <li>@new_creator_1 — Pending</li>
            <li>@new_creator_2 — Pending</li>
            <li>@new_creator_3 — Pending</li>
          </ul>
        </section>

      </div>
    </main>
  );
}
