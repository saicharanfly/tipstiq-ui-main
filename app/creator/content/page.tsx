"use client";

import CreatorDashboardHeader from "@/components/CreatorDashboardHeader";
import {
  TotalViewsCard,
  LikesCard,
  PartnershipsCard,
  RecentPostsPerformanceCard,
} from "@/app/dashboard/creator/page";

export default function ContentPage() {
  return (
    <>
      <CreatorDashboardHeader />

      <main className="bg-[#F1F5F9] px-6 py-6 min-h-[calc(100vh-56px)]">
        <div className="max-w-[1400px] mx-auto space-y-6">

          <div>
            <h1 className="text-xl font-semibold text-[#0F172A]">
              Content Performance
            </h1>
            <p className="text-sm text-gray-500">
              Track engagement, reach, and partnerships.
            </p>
          </div>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TotalViewsCard />
            <LikesCard />
            <PartnershipsCard />
          </section>

          <section>
            <RecentPostsPerformanceCard />
          </section>

        </div>
      </main>
    </>
  );
}
