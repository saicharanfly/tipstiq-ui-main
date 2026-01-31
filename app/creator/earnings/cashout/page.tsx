"use client";

import CreatorDashboardHeader from "@/components/CreatorDashboardHeader";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CashOutPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    amount: "",
    method: "UPI",
    account: "",
  });

  function handleSubmit() {
    // TEMP: Save locally (later replace with API)
    const existing = JSON.parse(
      localStorage.getItem("cashoutLedger") || "[]"
    );

    existing.unshift({
      id: `TXN-${Date.now()}`,
      date: new Date().toLocaleDateString(),
      amount: `₹${form.amount}`,
      method: form.method,
      status: "Pending",
    });

    localStorage.setItem("cashoutLedger", JSON.stringify(existing));

    router.push("/creator/earnings");
  }

  return (
    <>
      <CreatorDashboardHeader />

      <main className="bg-[#F1F5F9] px-6 py-6">
        <div className="max-w-[600px] mx-auto bg-white p-6 rounded-2xl shadow space-y-4">

          <h1 className="text-lg font-semibold">
            Request Cash-out
          </h1>

          <input
            placeholder="Amount (₹)"
            className="w-full border rounded-lg px-3 py-2"
            value={form.amount}
            onChange={(e) =>
              setForm({ ...form, amount: e.target.value })
            }
          />

          <select
            className="w-full border rounded-lg px-3 py-2"
            value={form.method}
            onChange={(e) =>
              setForm({ ...form, method: e.target.value })
            }
          >
            <option>UPI</option>
            <option>Bank Transfer</option>
          </select>

          <input
            placeholder="UPI ID / Bank Account"
            className="w-full border rounded-lg px-3 py-2"
            value={form.account}
            onChange={(e) =>
              setForm({ ...form, account: e.target.value })
            }
          />

          <button
            onClick={handleSubmit}
            className="w-full py-2.5 rounded-lg bg-[#3B6EDC] text-white"
          >
            Submit
          </button>
        </div>
      </main>
    </>
  );
}
