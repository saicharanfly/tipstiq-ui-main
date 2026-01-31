"use client";

import CreatorDashboardHeader from "@/components/CreatorDashboardHeader";
import WorldAudienceMap from "@/components/WorldAudienceMap";
import {
  AudienceHistoryCard,
  AudienceGrowthCard,
  SentimentCard,
  TotalCustomersCard,
} from "@/app/dashboard/creator/page";

export default function ReportsPage() {
  return (
    <>
      <CreatorDashboardHeader />

      <main className="bg-[#F1F5F9] px-6 py-6 min-h-[calc(100vh-56px)]">
        <div className="max-w-[1400px] mx-auto space-y-6">

          <div>
            <h1 className="text-xl font-semibold text-[#0F172A]">
              Reports & Analytics
            </h1>
            <p className="text-sm text-gray-500">
              Audience insights, growth, and sentiment.
            </p>
          </div>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <AudienceHistoryCard />
            <AudienceGrowthCard />
            <SentimentCard />
          </section>

          <section className="bg-white rounded-2xl p-5 shadow">
            <h3 className="text-sm font-medium mb-4">
              Audience Location
            </h3>
            <div className="h-[320px] flex items-center justify-center">
              <WorldAudienceMap />
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TotalCustomersCard />
          </section>

        </div>
      </main>
    </>
  );
}
