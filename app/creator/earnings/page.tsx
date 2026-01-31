"use client";

import CreatorDashboardHeader from "@/components/CreatorDashboardHeader";
import { CTRCard, TotalEarningsCard } from "@/app/dashboard/creator/page";
import CashoutLedger from "./_components/CashOutLedger";

export default function EarningsPage() {
  return (
    <>
      <CreatorDashboardHeader />

      <main className="bg-[#F1F5F9] px-6 py-6 min-h-[calc(100vh-56px)]">
        <div className="max-w-[1400px] mx-auto space-y-6">

          {/* HEADER */}
          <div>
            <h1 className="text-xl font-semibold text-[#0F172A]">
              Earnings & Monetization
            </h1>
            <p className="text-sm text-gray-500">
              Revenue, CTR, and payouts overview.
            </p>
          </div>

          {/* TOP CARDS */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CTRCard />
            <TotalEarningsCard />
          </section>

          {/* LEDGER */}
          <CashoutLedger />

        </div>
      </main>
    </>
  );
}
